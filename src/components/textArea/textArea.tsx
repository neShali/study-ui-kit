'use client';

import { Button } from '../button';
import { Icon } from '../icon';
import { Typography } from '../typography';
import { useChipsPosition } from '../../hooks/useChipsPosition';
import { countCodePoints, truncateCodePoints } from '../../utils/codePoints';
import { countGraphemes, truncateGraphemes } from '../../utils/graphemes';
import { IconName } from '../../icons/generated';
import clsx from 'clsx';
import React, { useCallback, useMemo, useRef, useState } from 'react';
import { useBrowserLayoutEffect } from '../../hooks/useBrowserLayoutEffect';

import styles from './textArea.module.scss';

const DEFAULT_ROW_HEIGHT = 20;
const DEFAULT_MAX_LENGTH = 500;

export interface IChip {
  id: string;
  label: string;
  removable?: boolean;
}

type TTextAreaVariants = 'default' | 'tags' | 'stacked';

export interface ITextArea extends Omit<
  React.TextareaHTMLAttributes<HTMLTextAreaElement>,
  'onChange' | 'value' | 'defaultValue' | 'onPaste'
> {
  chips?: IChip[];
  error?: boolean;
  header?: React.ReactNode;
  leftAction?: React.ReactNode;
  lengthUnit?: 'grapheme' | 'codePoint';
  maxHeight?: number;
  minHeight?: number;
  onChange?: (value: string) => void;
  onPaste?: React.ClipboardEventHandler<HTMLTextAreaElement>;
  onRemoveChip?: (id: string) => void;
  prefixIconName?: IconName;
  resizable?: boolean;
  rightAction?: React.ReactNode;
  textareaRef?: React.RefObject<HTMLTextAreaElement | null>;
  topContent?: React.ReactNode;
  defaultValue?: string;
  value?: string;
  variant?: TTextAreaVariants;
}

export const TextArea = React.forwardRef<HTMLTextAreaElement, ITextArea>(
  (
    {
      autoComplete,
      maxLength,
      lengthUnit = 'grapheme',
      resizable,
      minHeight,
      maxHeight,
      placeholder = 'Введите текст...',
      error,
      value: controlledValue,
      defaultValue = '',
      onChange,
      disabled = false,
      className,
      style = {},
      onKeyDown,
      onPaste,
      enterKeyHint,
      chips = [],
      onRemoveChip,
      header,
      leftAction,
      rightAction,
      topContent,
      prefixIconName,
      variant = 'default',
      readOnly,
      textareaRef: externalTextareaRef,
      ...textareaProps
    },
    ref
  ) => {
    const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
    const value = controlledValue ?? uncontrolledValue;
    const countCharacters = lengthUnit === 'codePoint' ? countCodePoints : countGraphemes;
    const truncateCharacters =
      lengthUnit === 'codePoint' ? truncateCodePoints : truncateGraphemes;
    const effectiveMaxLength =
      variant === 'default' && maxLength === undefined ? DEFAULT_MAX_LENGTH : maxLength;

    const containerRef = useRef<HTMLDivElement>(null);
    const internalTextareaRef = useRef<HTMLTextAreaElement>(null);
    const textareaRef = externalTextareaRef ?? internalTextareaRef;

    React.useImperativeHandle(ref, () => textareaRef.current!);
    React.useEffect(() => {
      const form = textareaRef.current?.form;
      if (!form || controlledValue !== undefined) return;
      const reset = () => setUncontrolledValue(defaultValue);
      form.addEventListener('reset', reset);
      return () => form.removeEventListener('reset', reset);
    }, [textareaRef, controlledValue, defaultValue]);
    const { chipContainerRef, textIndent, handleScroll } = useChipsPosition(chips, textareaRef);

    const [singleRowHeight, setSingleRowHeight] = useState<number | null>(null);
    const [currentHeight, setCurrentHeight] = useState<number | null>(null);
    const [userHeight, setUserHeight] = useState<number | null>(null);
    const [hasUserResized, setHasUserResized] = useState(false);

    const isTagsVariant = variant === 'tags';
    const isStackedVariant = variant === 'stacked';

    const resolvedMinHeight = useMemo(() => {
      if (typeof minHeight === 'number') return minHeight;
      return singleRowHeight ?? DEFAULT_ROW_HEIGHT;
    }, [minHeight, singleRowHeight]);

    const getMaxHeightLimit = useCallback((): number => {
      if (typeof maxHeight === 'number') return maxHeight;

      const textareaElement = textareaRef.current;
      if (!textareaElement) return Number.POSITIVE_INFINITY;

      const computedStyles = window.getComputedStyle(textareaElement);
      const computedMaxHeight = computedStyles.maxHeight;

      if (!computedMaxHeight || computedMaxHeight === 'none') return Number.POSITIVE_INFINITY;

      const parsed = Number.parseFloat(computedMaxHeight);
      if (Number.isFinite(parsed) && parsed > 0) return parsed;

      return Number.POSITIVE_INFINITY;
    }, [maxHeight, textareaRef]);

    const clampHeight = useCallback(
      (valueToClamp: number, maxHeightLimit: number) => {
        const minClamped = Math.max(valueToClamp, resolvedMinHeight);
        return Number.isFinite(maxHeightLimit)
          ? Math.min(minClamped, maxHeightLimit)
          : minClamped;
      },
      [resolvedMinHeight]
    );

    useBrowserLayoutEffect(() => {
      const textareaElement = textareaRef.current;
      if (!textareaElement) return;

      const previousValue = textareaElement.value;
      const previousRows = textareaElement.rows;

      textareaElement.value = '';
      textareaElement.rows = 1;

      const measured =
        textareaElement.scrollHeight ??
        textareaElement.getBoundingClientRect().height ??
        DEFAULT_ROW_HEIGHT;

      textareaElement.value = previousValue;
      textareaElement.rows = previousRows;

      setSingleRowHeight(measured);
    }, [textareaRef]);

    useBrowserLayoutEffect(() => {
      const textareaElement = textareaRef.current;
      if (!textareaElement) return;

      const maxHeightLimit = getMaxHeightLimit();

      const previousHeight = textareaElement.style.height;
      textareaElement.style.height = 'auto';
      const contentHeight = textareaElement.scrollHeight;
      textareaElement.style.height = previousHeight;

      let nextHeight: number;

      if (resizable) {
        nextHeight =
          hasUserResized && userHeight != null
            ? clampHeight(userHeight, maxHeightLimit)
            : clampHeight(contentHeight, maxHeightLimit);
      } else {
        nextHeight = clampHeight(contentHeight, maxHeightLimit);
      }

      setCurrentHeight(nextHeight);
    }, [
      value,
      textIndent,
      resizable,
      hasUserResized,
      userHeight,
      clampHeight,
      getMaxHeightLimit,
      textareaRef,
    ]);

    const dragCleanup = useRef<() => void>(undefined);
    React.useEffect(() => () => dragCleanup.current?.(), []);
    const startResize = (event: React.MouseEvent<HTMLButtonElement>) => {
      event.preventDefault();
      if (disabled) return;

      dragCleanup.current?.();
      const startY = event.clientY;

      const startHeight =
        currentHeight ??
        textareaRef.current?.getBoundingClientRect().height ??
        resolvedMinHeight;

      const maxHeightLimit = getMaxHeightLimit();

      const onMouseMove = (moveEvent: MouseEvent) => {
        const delta = moveEvent.clientY - startY;
        const nextHeight = clampHeight(startHeight + delta, maxHeightLimit);

        setHasUserResized(true);
        setUserHeight(nextHeight);
        setCurrentHeight(nextHeight);
      };

      const onMouseUp = () => {
        document.removeEventListener('mousemove', onMouseMove);
        document.removeEventListener('mouseup', onMouseUp);
      };

      dragCleanup.current = onMouseUp;
      document.addEventListener('mousemove', onMouseMove);
      document.addEventListener('mouseup', onMouseUp);
    };

    const handleResizeKey = (event: React.KeyboardEvent<HTMLButtonElement>) => {
      if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
      event.preventDefault();
      const step = event.key === 'ArrowDown' ? DEFAULT_ROW_HEIGHT : -DEFAULT_ROW_HEIGHT;
      const height = clampHeight(
        (currentHeight ?? resolvedMinHeight) + step,
        getMaxHeightLimit()
      );
      setHasUserResized(true);
      setUserHeight(height);
      setCurrentHeight(height);
    };

    const resetResizeMode = () => {
      setHasUserResized(false);
      setUserHeight(null);
    };

    const handleRemoveChip = (id: string, event: React.MouseEvent) => {
      event.preventDefault();
      onRemoveChip?.(id);
      setTimeout(() => textareaRef.current?.focus(), 0);
    };

    const shouldScroll = useMemo(() => {
      const textareaElement = textareaRef.current;
      if (!textareaElement) return false;
      if (currentHeight == null) return false;
      return textareaElement.scrollHeight > currentHeight;
    }, [currentHeight, textareaRef]);

    const shouldAlwaysScroll = isStackedVariant || isTagsVariant;

    const textareaCommonStyle: React.CSSProperties = {
      height: currentHeight ?? undefined,
      minHeight: resolvedMinHeight,
      overflowY: shouldAlwaysScroll || shouldScroll ? 'auto' : 'hidden',
    };

    const handleChange = useCallback(
      (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const nextValue = e.target.value;
        const limited =
          effectiveMaxLength == null
            ? nextValue
            : truncateCharacters(nextValue, effectiveMaxLength);
        if (controlledValue === undefined) setUncontrolledValue(limited);
        onChange?.(limited);
      },
      [effectiveMaxLength, onChange, truncateCharacters, controlledValue]
    );

    const tagTextareaEl = (
      <textarea
        aria-invalid={error || undefined}
        {...textareaProps}
        ref={textareaRef}
        className={styles.tagTextarea}
        disabled={disabled}
        enterKeyHint={enterKeyHint}
        readOnly={readOnly}
        style={{ ...textareaCommonStyle, textIndent: `${textIndent}px` }}
        value={value}
        autoComplete={autoComplete}
        onChange={handleChange}
        onKeyDown={onKeyDown}
        onPaste={onPaste}
        onScroll={handleScroll}
        placeholder={placeholder}
        rows={1}
      />
    );

    let variantContent: React.ReactNode;

    if (isStackedVariant) {
      variantContent = (
        <>
          {!!topContent && <div className={styles.topContent}>{topContent}</div>}
          {!!header && <div className={styles.stackedHeader}>{header}</div>}
          <div className={clsx(styles.stackedRow, !leftAction && styles.withPadding)}>
            {!!leftAction && <div className={styles.leftAction}>{leftAction}</div>}
            <div className={styles.tagsVariantWrapper}>{tagTextareaEl}</div>
            {!!rightAction && <div className={styles.rightAction}>{rightAction}</div>}
          </div>
        </>
      );
    } else if (isTagsVariant) {
      variantContent = (
        <>
          {!!leftAction && <div className={styles.leftAction}>{leftAction}</div>}

          <div className={styles.tagsVariantWrapper}>
            {chips.length > 0 && (
              <div ref={chipContainerRef} className={styles.chips}>
                {chips.map((chip) => (
                  <span key={chip.id} className={styles.chip}>
                    <Typography className={styles.chipLabel} variant="c1">
                      {chip.label}
                    </Typography>
                    {chip.removable !== false && (
                      <Button
                        className={styles.chipRemove}
                        type="button"
                        variant="text"
                        aria-label={`Удалить: ${chip.label}`}
                        disabled={disabled || readOnly}
                        iconName="close_tag_20"
                        onClick={(mouseEvent) => handleRemoveChip(chip.id, mouseEvent)}
                      />
                    )}
                  </span>
                ))}
              </div>
            )}
            {tagTextareaEl}
          </div>

          {!!rightAction && <div className={styles.rightAction}>{rightAction}</div>}
        </>
      );
    } else {
      variantContent = (
        <div className={styles.defaultVariantWrapper}>
          {!!prefixIconName && <Icon className={styles.prefixIcon} name={prefixIconName} />}

          <textarea
            aria-invalid={error || undefined}
            {...textareaProps}
            ref={textareaRef}
            className={styles.textarea}
            disabled={disabled}
            enterKeyHint={enterKeyHint}
            readOnly={readOnly}
            style={textareaCommonStyle}
            value={value}
            autoComplete={autoComplete}
            onChange={handleChange}
            onKeyDown={onKeyDown}
            onPaste={onPaste}
            placeholder={placeholder}
            rows={1}
          />
          {!!rightAction && rightAction}
        </div>
      );
    }

    return (
      <div
        ref={containerRef}
        className={clsx(
          styles.wrapper,
          resizable ? styles.resizable : styles.fixed,
          error && styles.error,
          disabled && styles.disabled,
          isTagsVariant && styles.tagsVariant,
          isStackedVariant && styles.stackedVariant,
          !isStackedVariant && !leftAction && styles.withPadding,
          className
        )}
        style={style}
        onClick={(event) => {
          if (!(event.target as Element).closest('button, a, input, textarea, select'))
            textareaRef.current?.focus();
        }}
      >
        {variantContent}
        {maxLength != null && (
          <Typography className={styles.counter} variant="h12">
            {`${countCharacters(value)}/${maxLength}`}
          </Typography>
        )}

        {resizable && (
          <button
            type="button"
            disabled={disabled}
            aria-label="Высота поля. Изменить стрелками вверх и вниз"
            onKeyDown={handleResizeKey}
            className={clsx(styles.resizeHandle, disabled && styles.disabled)}
            onDoubleClick={resetResizeMode}
            onMouseDown={startResize}
          >
            <Icon className={styles.resizeIcon} name="chevronsDownRight_12" />
          </button>
        )}
      </div>
    );
  }
);
TextArea.displayName = 'TextArea';
