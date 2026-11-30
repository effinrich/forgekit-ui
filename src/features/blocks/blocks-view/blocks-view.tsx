import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { css } from 'styled-system/css';
import { BLOCK_CATEGORIES, BLOCK_REGISTRY } from '../../../shared/blocks/block-registry';
import type { BlockCategory, DocsRoute } from '../../../shared/types/design-system';
import { Button } from '../../../shared/ui';
import { BlockShowcaseCard } from './partials/block-showcase-card';

interface BlocksViewProps {
  selectedBlockId?: string;
  onNavigate: (route: DocsRoute) => void;
}

const pageStack = css({ display: 'flex', flexDirection: 'column', gap: '6' });
const headerBlock = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '2.5',
  pb: '5',
  borderBottomWidth: '1px',
  borderBottomStyle: 'solid',
  borderBottomColor: 'border.default',
});
const titleStyle = css({
  fontFamily: 'display',
  fontSize: '2xl',
  fontWeight: '700',
  letterSpacing: '-0.02em',
  color: 'fg.strong',
  margin: '0',
});
const leadStyle = css({
  fontSize: 'sm',
  color: 'fg.muted',
  lineHeight: '1.6',
  maxW: '2xl',
  margin: '0',
});
const filterBar = css({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: '2',
});
const pillBtnBase = css({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '2',
  px: '3',
  py: '1.5',
  borderRadius: 'md',
  borderWidth: '1px',
  borderStyle: 'solid',
  fontSize: 'xs',
  fontWeight: '500',
  cursor: 'pointer',
  whiteSpace: 'nowrap',
  transition: 'border-color 140ms ease, background-color 140ms ease, color 140ms ease',
});
const pillBtnActive = css({
  borderColor: 'accent.default',
  bg: 'bg.subtle',
  color: 'accent.hover',
  fontWeight: '600',
});
const pillBtnIdle = css({
  borderColor: 'border.default',
  bg: 'bg.panel',
  color: 'fg.muted',
  _hover: { borderColor: 'border.strong', color: 'fg.default' },
});
const countMono = css({
  fontFamily: 'mono',
  fontSize: '2xs',
  fontVariantNumeric: 'tabular-nums',
  opacity: '0.8',
});
const blocksStack = css({ display: 'flex', flexDirection: 'column', gap: '6' });
const iconSm = css({ h: '3.5', w: '3.5' });

export function BlocksView({ selectedBlockId, onNavigate }: BlocksViewProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | BlockCategory>('all');

  const focusedBlock = selectedBlockId
    ? BLOCK_REGISTRY.find((block) => block.id === selectedBlockId)
    : undefined;

  const visibleBlocks = focusedBlock
    ? [focusedBlock]
    : activeCategory === 'all'
      ? BLOCK_REGISTRY
      : BLOCK_REGISTRY.filter((block) => block.category === activeCategory);

  return (
    <div className={pageStack}>
      <header className={headerBlock}>
        {focusedBlock && (
          <div>
            <Button variant="ghost" size="sm" onClick={() => onNavigate({ kind: 'blocks' })}>
              <ArrowLeft className={iconSm} aria-hidden="true" />
              <span>All Blocks ({BLOCK_REGISTRY.length})</span>
            </Button>
          </div>
        )}
        <h1 className={titleStyle}>
          {focusedBlock ? `${focusedBlock.name} Block` : 'Page Blocks & Sections'}
        </h1>
        <p className={leadStyle}>
          Free, open-code page sections composed exclusively from ForgeKit Ark UI v5 + Panda CSS v2
          primitives—adapt automatically to Obsidian, Alabaster, and custom Theme Builder presets
          with zero inline styles.
        </p>
      </header>

      {!focusedBlock && (
        <div role="tablist" aria-label="Block categories" className={filterBar}>
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'all'}
            onClick={() => setActiveCategory('all')}
            className={`${pillBtnBase} ${activeCategory === 'all' ? pillBtnActive : pillBtnIdle}`}
          >
            <span>All Blocks</span>
            <span className={countMono}>{BLOCK_REGISTRY.length}</span>
          </button>
          {BLOCK_CATEGORIES.map((category) => {
            const selected = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveCategory(category.id)}
                className={`${pillBtnBase} ${selected ? pillBtnActive : pillBtnIdle}`}
              >
                <span>{category.label}</span>
                <span className={countMono}>{category.count}</span>
              </button>
            );
          })}
        </div>
      )}

      <div className={blocksStack}>
        {visibleBlocks.map((block) => (
          <BlockShowcaseCard key={block.id} block={block} />
        ))}
      </div>
    </div>
  );
}
