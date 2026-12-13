import type { Meta, StoryObj } from '@storybook/react-vite';

import { Typography } from './typography';
import { typographyConfig } from './typography.config';

const meta: Meta<typeof Typography> = {
  component: Typography,
  render: ({ asChild, children, ...args }) => (
    <Typography {...args} asChild={asChild}>
      {asChild ? <span>{children}</span> : children}
    </Typography>
  ),
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  title: 'Components/Typography',
};

export default meta;
type Story = StoryObj<typeof Typography>;

export const WebHeaderW1: Story = {
  args: {
    children: `W1 — ${typographyConfig.webHeaders.w1.weight}/${typographyConfig.webHeaders.w1.size}/${typographyConfig.webHeaders.w1.lineHeight}`,
    variant: 'w1',
  },
};

export const WebHeaderW2: Story = {
  args: {
    children: `W2 — ${typographyConfig.webHeaders.w2.weight}/${typographyConfig.webHeaders.w2.size}/${typographyConfig.webHeaders.w2.lineHeight}`,
    variant: 'w2',
  },
};

export const WebHeaderW3: Story = {
  args: {
    children: `W3 — ${typographyConfig.webHeaders.w3.weight}/${typographyConfig.webHeaders.w3.size}/${typographyConfig.webHeaders.w3.lineHeight}`,
    variant: 'w3',
  },
};

export const WebHeaderW4: Story = {
  args: {
    children: `W4 — ${typographyConfig.webHeaders.w4.weight}/${typographyConfig.webHeaders.w4.size}/${typographyConfig.webHeaders.w4.lineHeight}`,
    variant: 'w4',
  },
};

export const HeaderH1: Story = {
  args: {
    children: `H1 — ${typographyConfig.headers.h1.weight}/${typographyConfig.headers.h1.size}/${typographyConfig.headers.h1.lineHeight}`,
    variant: 'h1',
  },
};

export const HeaderH2: Story = {
  args: {
    children: `H2 — ${typographyConfig.headers.h2.weight}/${typographyConfig.headers.h2.size}/${typographyConfig.headers.h2.lineHeight}`,
    variant: 'h2',
  },
};

export const HeaderH3: Story = {
  args: {
    children: `H3 — ${typographyConfig.headers.h3.weight}/${typographyConfig.headers.h3.size}/${typographyConfig.headers.h3.lineHeight}`,
    variant: 'h3',
  },
};

export const HeaderH4: Story = {
  args: {
    children: `H4 — ${typographyConfig.headers.h4.weight}/${typographyConfig.headers.h4.size}/${typographyConfig.headers.h4.lineHeight}`,
    variant: 'h4',
  },
};

export const HeaderH5: Story = {
  args: {
    children: `H5 — ${typographyConfig.headers.h5.weight}/${typographyConfig.headers.h5.size}/${typographyConfig.headers.h5.lineHeight}`,
    variant: 'h5',
  },
};

export const HeaderH6: Story = {
  args: {
    children: `H6 — ${typographyConfig.headers.h6.weight}/${typographyConfig.headers.h6.size}/${typographyConfig.headers.h6.lineHeight}`,
    variant: 'h6',
  },
};

export const HeaderH7: Story = {
  args: {
    children: `H7 — ${typographyConfig.headers.h6.weight}/${typographyConfig.headers.h7.size}/${typographyConfig.headers.h7.lineHeight}`,
    variant: 'h7',
  },
};
export const HeaderH8: Story = {
  args: {
    children: `H8 — ${typographyConfig.headers.h8.weight}/${typographyConfig.headers.h8.size}/${typographyConfig.headers.h8.lineHeight}`,
    variant: 'h8',
  },
};
export const HeaderH9: Story = {
  args: {
    children: `H9 — ${typographyConfig.headers.h9.weight}/${typographyConfig.headers.h9.size}/${typographyConfig.headers.h9.lineHeight}`,
    variant: 'h9',
  },
};
export const HeaderH10: Story = {
  args: {
    children: `H10 — ${typographyConfig.headers.h10.weight}/${typographyConfig.headers.h10.size}/${typographyConfig.headers.h10.lineHeight}`,
    variant: 'h10',
  },
};
export const HeaderH11: Story = {
  args: {
    children: `H11 — ${typographyConfig.headers.h11.weight}/${typographyConfig.headers.h11.size}/${typographyConfig.headers.h11.lineHeight}`,
    variant: 'h11',
  },
};
export const HeaderH12: Story = {
  args: {
    children: `H12 — ${typographyConfig.headers.h12.weight}/${typographyConfig.headers.h12.size}/${typographyConfig.headers.h12.lineHeight}`,
    variant: 'h12',
  },
};

export const BodyBLead: Story = {
  args: {
    children: `B Lead — 400 / ${typographyConfig.body.bLead.size}/${typographyConfig.body.bLead.lineHeight}`,
    variant: 'bLead',
  },
};

export const BodyB1: Story = {
  args: {
    children: `B1 — 400 / ${typographyConfig.body.b1.size}/${typographyConfig.body.b1.lineHeight}`,
    variant: 'b1',
  },
};

export const BodyB2: Story = {
  args: {
    children: `B2 — 400 / ${typographyConfig.body.b2.size}/${typographyConfig.body.b2.lineHeight}`,
    variant: 'b2',
  },
};

export const BodyB3: Story = {
  args: {
    children: `B3 — 400 / ${typographyConfig.body.b3.size}/${typographyConfig.body.b3.lineHeight}`,
    variant: 'b3',
  },
};

export const BodyB4: Story = {
  args: {
    children: `B4 — 400 / ${typographyConfig.body.b4.size}/${typographyConfig.body.b4.lineHeight}`,
    variant: 'b4',
  },
};

export const BodyB5: Story = {
  args: {
    children: `B5 — 400 / ${typographyConfig.body.b5.size}/${typographyConfig.body.b5.lineHeight}`,
    variant: 'b5',
  },
};

export const CaptionC1: Story = {
  args: {
    children: `C1 — 400 / ${typographyConfig.caption.c1.size}/${typographyConfig.caption.c1.lineHeight}`,
    variant: 'c1',
  },
};

export const CaptionC2: Story = {
  args: {
    children: `C2 — 400 / ${typographyConfig.caption.c2.size}/${typographyConfig.caption.c2.lineHeight}`,
    variant: 'c2',
  },
};

export const CaptionC3: Story = {
  args: {
    children: `C3 — 400 / ${typographyConfig.caption.c3.size}/${typographyConfig.caption.c3.lineHeight}`,
    variant: 'c3',
  },
};
