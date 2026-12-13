import React, { FC } from 'react';

import { Typography } from '../../typography';

import styles from './tabCounter.module.scss';

interface TabCounterProps {
  count: number;
}

export const TabCounter: FC<TabCounterProps> = ({ count }) => {
  if (count <= 0) return null;
  const displayCount = count > 99 ? '99+' : count;

  return (
    <Typography className={styles.counter} component="span" variant="h12">
      {displayCount}
    </Typography>
  );
};
