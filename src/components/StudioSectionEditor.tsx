import { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Collapse from '@mui/material/Collapse';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import InputBase from '@mui/material/InputBase';
import Paper from '@mui/material/Paper';
import Switch from '@mui/material/Switch';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import ArrowDownwardRoundedIcon from '@mui/icons-material/ArrowDownwardRounded';
import ArrowUpwardRoundedIcon from '@mui/icons-material/ArrowUpwardRounded';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import ExpandLessRoundedIcon from '@mui/icons-material/ExpandLessRounded';
import ExpandMoreRoundedIcon from '@mui/icons-material/ExpandMoreRounded';
import { useTheme } from '@mui/material/styles';
import type { ArticleSection } from '../data/articles';

interface StudioSectionEditorProps {
  section: ArticleSection;
  index: number;
  total: number;
  onChange: (updated: ArticleSection) => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onDelete: () => void;
}

export function StudioSectionEditor({
  section,
  index,
  total,
  onChange,
  onMoveUp,
  onMoveDown,
  onDelete,
}: StudioSectionEditorProps) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const [expanded, setExpanded] = useState(index < 2);

  const inputBoxSx = {
    px: 1.5,
    py: 0.9,
    borderRadius: '8px',
    border: '1px solid',
    borderColor: isDark ? 'rgba(194,224,255,0.16)' : '#DAE2ED',
    bgcolor: isDark ? '#0F1214' : '#FAFBFC',
    fontSize: '0.86rem',
    color: 'text.primary',
    width: '100%',
    '&:focus-within': {
      borderColor: '#007FFF',
      bgcolor: isDark ? '#141A1F' : '#FFFFFF',
    },
  };

  const updateParagraph = (pIdx: number, val: string) => {
    const next = [...section.paragraphs];
    next[pIdx] = val;
    onChange({ ...section, paragraphs: next });
  };

  const addParagraph = () => {
    onChange({ ...section, paragraphs: [...section.paragraphs, '在此输入新增正文分析段落...'] });
  };

  const removeParagraph = (pIdx: number) => {
    if (section.paragraphs.length <= 1) return;
    onChange({
      ...section,
      paragraphs: section.paragraphs.filter((_, i) => i !== pIdx),
    });
  };

  const bullets = section.bullets ?? [];
  const updateBullet = (bIdx: number, field: 'lead' | 'text', val: string) => {
    const next = bullets.map((b, i) => (i === bIdx ? { ...b, [field]: val } : b));
    onChange({ ...section, bullets: next });
  };

  const addBullet = () => {
    onChange({
      ...section,
      bullets: [...bullets, { lead: '新增核心要点：', text: '补充关键论据与定量拆解说明。' }],
    });
  };

  const removeBullet = (bIdx: number) => {
    const next = bullets.filter((_, i) => i !== bIdx);
    onChange({ ...section, bullets: next.length > 0 ? next : undefined });
  };

  const toggleTable = (checked: boolean) => {
    if (checked) {
      onChange({
        ...section,
        table: section.table ?? {
          headers: ['对比指标', '当前表现', '行业基准', '评估结论'],
          rows: [
            ['核心毛利率', '行业领先', '均值水平', '护城河稳固'],
            ['自由现金流', '充沛稳健', '波动较大', '安全边际厚'],
          ],
        },
      });
    } else {
      onChange({ ...section, table: undefined });
    }
  };

  const updateTableHeader = (cIdx: number, val: string) => {
    if (!section.table) return;
    const headers = [...section.table.headers];
    headers[cIdx] = val;
    onChange({ ...section, table: { ...section.table, headers } });
  };

  const updateTableCell = (rIdx: number, cIdx: number, val: string) => {
    if (!section.table) return;
    const rows = section.table.rows.map((r, ri) =>
      ri === rIdx ? r.map((c, ci) => (ci === cIdx ? val : c)) : r,
    );
    onChange({ ...section, table: { ...section.table, rows } });
  };

  const addTableRow = () => {
    if (!section.table) return;
    const emptyRow = section.table.headers.map((_, idx) => (idx === 0 ? '新指标项' : '待填写'));
    onChange({
      ...section,
      table: { ...section.table, rows: [...section.table.rows, emptyRow] },
    });
  };

  const removeTableRow = (rIdx: number) => {
    if (!section.table || section.table.rows.length <= 1) return;
    onChange({
      ...section,
      table: {
        ...section.table,
        rows: section.table.rows.filter((_, i) => i !== rIdx),
      },
    });
  };

  return (
    <Paper
      id={`studio-sec-${section.id}`}
      elevation={0}
      sx={{
        borderRadius: '12px',
        border: '1px solid',
        borderColor: expanded
          ? isDark
            ? 'rgba(102, 178, 255, 0.35)'
            : '#99CCF3'
          : 'divider',
        overflow: 'hidden',
        scrollMarginTop: '84px',
      }}
    >
      {/* Section Card Header */}
      <Box
        sx={{
          px: 2,
          py: 1.35,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 1.5,
          bgcolor: isDark ? 'rgba(255,255,255,0.02)' : '#F8FAFC',
          borderBottom: expanded ? '1px solid' : 'none',
          borderColor: 'divider',
        }}
      >
        <Box
          onClick={() => setExpanded((v) => !v)}
          sx={{ display: 'flex', alignItems: 'center', gap: 1, minWidth: 0, flex: 1, cursor: 'pointer' }}
        >
          <Chip
            label={`#${section.id}`}
            size="small"
            sx={{
              height: 22,
              fontFamily: '"IBM Plex Mono", monospace',
              fontSize: '0.68rem',
              fontWeight: 700,
              bgcolor: isDark ? 'rgba(0,127,255,0.16)' : '#EBF5FF',
              color: 'primary.main',
            }}
          />
          <Typography noWrap sx={{ fontWeight: 700, fontSize: '0.9rem' }}>
            {section.title}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.35, flexShrink: 0 }}>
          <Tooltip title="上移章节">
            <span>
              <IconButton size="small" disabled={index === 0} onClick={onMoveUp}>
                <ArrowUpwardRoundedIcon sx={{ fontSize: 17 }} />
              </IconButton>
            </span>
          </Tooltip>
          <Tooltip title="下移章节">
            <span>
              <IconButton size="small" disabled={index === total - 1} onClick={onMoveDown}>
                <ArrowDownwardRoundedIcon sx={{ fontSize: 17 }} />
              </IconButton>
            </span>
          </Tooltip>
          <Tooltip title="删除章节">
            <span>
              <IconButton size="small" disabled={total <= 1} onClick={onDelete} color="error">
                <DeleteOutlineRoundedIcon sx={{ fontSize: 18 }} />
              </IconButton>
            </span>
          </Tooltip>
          <IconButton size="small" onClick={() => setExpanded((v) => !v)}>
            {expanded ? (
              <ExpandLessRoundedIcon sx={{ fontSize: 20 }} />
            ) : (
              <ExpandMoreRoundedIcon sx={{ fontSize: 20 }} />
            )}
          </IconButton>
        </Box>
      </Box>

      {/* Collapsible Editor Body */}
      <Collapse in={expanded}>
        <Box sx={{ p: 2.25, display: 'flex', flexDirection: 'column', gap: 2.25 }}>
          {/* Section Title & Anchor ID */}
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: '3fr 1fr' },
              gap: 1.5,
            }}
          >
            <Box>
              <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.secondary', mb: 0.5, display: 'block' }}>
                章节标题（同步显示在右侧 CONTENTS 目录）
              </Typography>
              <InputBase
                value={section.title}
                onChange={(e) => onChange({ ...section, title: e.target.value })}
                sx={inputBoxSx}
              />
            </Box>
            <Box>
              <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.secondary', mb: 0.5, display: 'block' }}>
                锚点 ID
              </Typography>
              <InputBase
                value={section.id}
                onChange={(e) =>
                  onChange({
                    ...section,
                    id: e.target.value.replace(/\s+/g, '-').toLowerCase(),
                  })
                }
                sx={{ ...inputBoxSx, fontFamily: '"IBM Plex Mono", monospace', fontSize: '0.8rem' }}
              />
            </Box>
          </Box>

          {/* Paragraphs */}
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 0.75 }}>
              <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.secondary' }}>
                正文段落 ({section.paragraphs.length})
              </Typography>
              <Button size="small" startIcon={<AddRoundedIcon />} onClick={addParagraph} sx={{ fontSize: '0.76rem' }}>
                添加段落
              </Button>
            </Box>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              {section.paragraphs.map((para, pIdx) => (
                <Box key={pIdx} sx={{ display: 'flex', alignItems: 'flex-start', gap: 0.75 }}>
                  <InputBase
                    multiline
                    minRows={2}
                    value={para}
                    onChange={(e) => updateParagraph(pIdx, e.target.value)}
                    sx={{ ...inputBoxSx, lineHeight: 1.65 }}
                  />
                  {section.paragraphs.length > 1 && (
                    <IconButton size="small" onClick={() => removeParagraph(pIdx)} sx={{ mt: 0.5 }}>
                      <DeleteOutlineRoundedIcon sx={{ fontSize: 17, color: 'text.secondary' }} />
                    </IconButton>
                  )}
                </Box>
              ))}
            </Box>
          </Box>

          <Divider />

          {/* Bullet Points */}
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 0.75 }}>
              <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.secondary' }}>
                结构化要点列表 ({bullets.length})
              </Typography>
              <Button size="small" startIcon={<AddRoundedIcon />} onClick={addBullet} sx={{ fontSize: '0.76rem' }}>
                添加要点
              </Button>
            </Box>
            {bullets.length > 0 && (
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                {bullets.map((b, bIdx) => (
                  <Box
                    key={bIdx}
                    sx={{
                      display: 'grid',
                      gridTemplateColumns: { xs: '1fr', sm: '200px 1fr auto' },
                      gap: 1,
                      alignItems: 'center',
                    }}
                  >
                    <InputBase
                      value={b.lead}
                      placeholder="加粗小标题："
                      onChange={(e) => updateBullet(bIdx, 'lead', e.target.value)}
                      sx={{ ...inputBoxSx, fontWeight: 700 }}
                    />
                    <InputBase
                      value={b.text}
                      placeholder="要点详细阐述..."
                      onChange={(e) => updateBullet(bIdx, 'text', e.target.value)}
                      sx={inputBoxSx}
                    />
                    <IconButton size="small" onClick={() => removeBullet(bIdx)}>
                      <DeleteOutlineRoundedIcon sx={{ fontSize: 17, color: 'text.secondary' }} />
                    </IconButton>
                  </Box>
                ))}
              </Box>
            )}
          </Box>

          <Divider />

          {/* Data Table Toggle & Matrix Editor */}
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.secondary' }}>
                结构化数据对比表格
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                  {section.table ? '已启用' : '未启用'}
                </Typography>
                <Switch
                  size="small"
                  checked={Boolean(section.table)}
                  onChange={(e) => toggleTable(e.target.checked)}
                />
              </Box>
            </Box>

            {section.table && (
              <Box sx={{ overflowX: 'auto' }}>
                <Box
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: `repeat(${section.table.headers.length}, minmax(120px, 1fr)) 36px`,
                    gap: 0.75,
                    mb: 0.75,
                  }}
                >
                  {section.table.headers.map((h, cIdx) => (
                    <InputBase
                      key={cIdx}
                      value={h}
                      onChange={(e) => updateTableHeader(cIdx, e.target.value)}
                      sx={{
                        ...inputBoxSx,
                        fontWeight: 700,
                        fontSize: '0.8rem',
                        bgcolor: isDark ? 'rgba(0,127,255,0.1)' : '#F0F7FF',
                      }}
                    />
                  ))}
                  <Box />
                </Box>

                {section.table.rows.map((row, rIdx) => (
                  <Box
                    key={rIdx}
                    sx={{
                      display: 'grid',
                      gridTemplateColumns: `repeat(${section.table!.headers.length}, minmax(120px, 1fr)) 36px`,
                      gap: 0.75,
                      mb: 0.75,
                      alignItems: 'center',
                    }}
                  >
                    {row.map((cell, cIdx) => (
                      <InputBase
                        key={cIdx}
                        value={cell}
                        onChange={(e) => updateTableCell(rIdx, cIdx, e.target.value)}
                        sx={{ ...inputBoxSx, fontSize: '0.8rem' }}
                      />
                    ))}
                    <IconButton size="small" onClick={() => removeTableRow(rIdx)}>
                      <DeleteOutlineRoundedIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                    </IconButton>
                  </Box>
                ))}

                <Button size="small" startIcon={<AddRoundedIcon />} onClick={addTableRow} sx={{ mt: 0.5, fontSize: '0.76rem' }}>
                  添加表格行
                </Button>
              </Box>
            )}
          </Box>
        </Box>
      </Collapse>
    </Paper>
  );
}
