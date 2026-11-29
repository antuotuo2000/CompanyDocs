import { useEffect, useState } from 'react';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import ButtonBase from '@mui/material/ButtonBase';
import Chip from '@mui/material/Chip';
import Collapse from '@mui/material/Collapse';
import Dialog from '@mui/material/Dialog';
import Divider from '@mui/material/Divider';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import InputBase from '@mui/material/InputBase';
import MenuItem from '@mui/material/MenuItem';
import Paper from '@mui/material/Paper';
import Select from '@mui/material/Select';
import Snackbar from '@mui/material/Snackbar';
import Switch from '@mui/material/Switch';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import DownloadRoundedIcon from '@mui/icons-material/DownloadRounded';
import ExpandMoreRoundedIcon from '@mui/icons-material/ExpandMoreRounded';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import NewReleasesOutlinedIcon from '@mui/icons-material/NewReleasesOutlined';
import OpenInNewRoundedIcon from '@mui/icons-material/OpenInNewRounded';
import PublishRoundedIcon from '@mui/icons-material/PublishRounded';
import RestartAltRoundedIcon from '@mui/icons-material/RestartAltRounded';
import TranslateRoundedIcon from '@mui/icons-material/TranslateRounded';
import { useTheme } from '@mui/material/styles';
import { Link as RouterLink, useNavigate, useParams } from 'react-router-dom';
import { BrandMark } from '../components/BrandMark';
import { ArticleContent } from '../components/ArticleContent';
import { StudioSectionEditor } from '../components/StudioSectionEditor';
import { COMPANIES, getCompanyByTicker } from '../data/companies';
import { DIMENSIONS, getDimensionById, type DimensionId } from '../data/dimensions';
import type { ArticleSection, ResearchArticle } from '../data/articles';
import {
  createCustomArticle,
  getLiveArticleBySlug,
  getLiveArticleGroupsFor,
  getLiveVersionsForCompany,
  isArticleCustomized,
  publishNewCompanyVersion,
  resetArticleOverride,
  saveArticleOverride,
  updateVersionChangelog,
  useCmsSnapshot,
} from '../data/cmsStore';
import { useLanguage } from '../i18n/LanguageContext';

interface StudioPageProps {
  mode: 'light' | 'dark';
  onToggleMode: () => void;
}

const DEFAULT_GROUPS = [
  '研究导读',
  '核心专题深拆',
  '对标与风险验证',
  '产业链与技术底座',
  '全球化与区域市场',
  '一手财报与溯源档案',
];

export function StudioPage({ mode, onToggleMode }: StudioPageProps) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const navigate = useNavigate();
  const params = useParams();
  const cmsSnap = useCmsSnapshot();
  void cmsSnap;
  const { isEn, toggleLang } = useLanguage();

  const activeDim = getDimensionById(params.dimensionId ?? 'products-services');
  const activeCompany = getCompanyByTicker(params.ticker ?? 'AAPL');
  const sourceArticle = getLiveArticleBySlug(
    activeCompany.ticker,
    activeDim.id,
    params.articleSlug,
  );
  const versions = getLiveVersionsForCompany(activeCompany.ticker);
  const activeVersion = versions[0];

  const [draft, setDraft] = useState<ResearchArticle>(() => structuredClone(sourceArticle));
  const [viewTab, setViewTab] = useState<'edit' | 'split' | 'preview'>('edit');
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    研究导读: true,
    [sourceArticle.group]: true,
  });

  // New Page Dialog State
  const [newPageOpen, setNewPageOpen] = useState(false);
  const [newPageNavLabel, setNewPageNavLabel] = useState('');
  const [newPageGroup, setNewPageGroup] = useState('核心专题深拆');

  // New Version Release Dialog State
  const [newVerOpen, setNewVerOpen] = useState(false);
  const [newVerCode, setNewVerCode] = useState('v20261129Q4');
  const [newVerPeriod, setNewVerPeriod] = useState('2026 Q4');
  const [newVerLog, setNewVerLog] = useState('同步最新财报与经营跟踪数据，更新核心专题章节。');

  const [versionLogDraft, setVersionLogDraft] = useState(activeVersion.changelog);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    setDraft(structuredClone(sourceArticle));
    setOpenGroups((prev) => ({ ...prev, [sourceArticle.group]: true }));
  }, [sourceArticle.slug, activeCompany.ticker, activeDim.id]);

  useEffect(() => {
    setVersionLogDraft(activeVersion.changelog);
  }, [activeVersion.version, activeCompany.ticker]);

  const groups = getLiveArticleGroupsFor(activeCompany.ticker, activeDim.id);

  const inputSx = {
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

  const handleSavePublish = () => {
    const today = new Date().toISOString().slice(0, 10);
    const totalChars = draft.sections.reduce(
      (sum, s) => sum + s.paragraphs.join('').length + (s.bullets?.map((b) => b.text).join('').length ?? 0),
      0,
    );
    const updated: ResearchArticle = {
      ...draft,
      updatedAt: today,
      wordCount: draft.wordCount || `${Math.max(1.2, Number((totalChars / 1000).toFixed(1)))}k 字`,
    };
    saveArticleOverride(updated);
    if (versionLogDraft !== activeVersion.changelog) {
      updateVersionChangelog(activeCompany.ticker, activeVersion.version, versionLogDraft);
    }
    setDraft(updated);
    setToastMsg(`已保存并发布「${updated.navLabel}」，前台详情页已实时生效！`);
  };

  const handleResetDefault = () => {
    resetArticleOverride(activeCompany.ticker, activeDim.id, draft.slug);
    const fresh = getLiveArticleBySlug(activeCompany.ticker, activeDim.id, draft.slug);
    setDraft(structuredClone(fresh));
    setToastMsg('已恢复该页面的默认初始内容');
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(draft, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${draft.slug}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setToastMsg(`已导出 ${draft.slug}.json`);
  };

  const handleCreatePage = () => {
    const label = newPageNavLabel.trim();
    if (!label) return;
    const slug = `${activeCompany.ticker.toLowerCase()}-${activeDim.id}-custom-${Date.now().toString().slice(-5)}`;
    const newArticle: ResearchArticle = {
      slug,
      group: newPageGroup,
      navLabel: label,
      ticker: activeCompany.ticker,
      dimensionId: activeDim.id,
      title: `${activeCompany.name} (${activeCompany.ticker}) — ${label}`,
      subtitle: `围绕 ${activeCompany.name} 在「${activeDim.name}」维度的专项研究笔记与一手数据拆解。`,
      updatedAt: new Date().toISOString().slice(0, 10),
      wordCount: '6.5k 字',
      sourceNote: `数据溯源：${activeCompany.enName} 公开披露材料及投研工作台原创整理。`,
      isNew: true,
      kpis: activeCompany.highlights.map((h) => ({
        label: h.label,
        value: h.value,
        note: h.delta,
      })),
      sections: [
        {
          id: 'sec-01',
          title: '01. 核心观点与研究背景',
          paragraphs: ['在此撰写本章节的核心投研判断、行业背景与关键论据...'],
          bullets: [{ lead: '关键洞察：', text: '补充定量或定性核心结论。' }],
        },
        {
          id: 'sec-02',
          title: '02. 核心数据验证与跟踪锚点',
          paragraphs: ['补充财报验证数据与下一季度重点跟踪指标...'],
        },
      ],
    };
    createCustomArticle(newArticle);
    setNewPageOpen(false);
    setNewPageNavLabel('');
    navigate(`/studio/${activeDim.id}/${activeCompany.ticker}/${slug}`);
    setToastMsg(`已新建详情子页「${label}」`);
  };

  const handlePublishNewVersion = () => {
    const code = newVerCode.trim();
    if (!code) return;
    publishNewCompanyVersion({
      version: code,
      ticker: activeCompany.ticker,
      releaseDate: new Date().toISOString().slice(0, 10),
      fiscalPeriod: newVerPeriod.trim() || '最新财报季',
      isLatest: true,
      statusLabel: '最新',
      changelog: newVerLog.trim() || '发布新版本研究更新。',
      updatedDimensions: [activeDim.id],
    });
    setNewVerOpen(false);
    setToastMsg(`已为 ${activeCompany.ticker} 发布新版本 ${code}！`);
  };

  const updateSection = (idx: number, updatedSec: ArticleSection) => {
    const next = [...draft.sections];
    next[idx] = updatedSec;
    setDraft({ ...draft, sections: next });
  };

  const addSection = () => {
    const num = String(draft.sections.length + 1).padStart(2, '0');
    const newSec: ArticleSection = {
      id: `sec-${num}-${Date.now().toString().slice(-3)}`,
      title: `${num}. 新增专题分析章节`,
      paragraphs: ['在此输入该章节的深度拆解内容，右侧目录会自动同步生成跳转锚点...'],
    };
    setDraft({ ...draft, sections: [...draft.sections, newSec] });
  };

  const moveSection = (from: number, to: number) => {
    if (to < 0 || to >= draft.sections.length) return;
    const next = [...draft.sections];
    const [picked] = next.splice(from, 1);
    next.splice(to, 0, picked);
    setDraft({ ...draft, sections: next });
  };

  const deleteSection = (idx: number) => {
    if (draft.sections.length <= 1) return;
    setDraft({
      ...draft,
      sections: draft.sections.filter((_, i) => i !== idx),
    });
  };

  const sidebarTree = (
    <Box sx={{ p: 1.5, display: 'flex', flexDirection: 'column', gap: 1 }}>
      <Button
        fullWidth
        variant="outlined"
        startIcon={<AddRoundedIcon />}
        onClick={() => setNewPageOpen(true)}
        sx={{
          mb: 0.5,
          py: 0.85,
          borderRadius: '10px',
          fontWeight: 700,
          borderStyle: 'dashed',
        }}
      >
        新建详情子页
      </Button>

      {groups.map((grp) => {
        const isOpen = Boolean(openGroups[grp.groupTitle]);
        return (
          <Box key={grp.groupTitle}>
            <Box
              onClick={() =>
                setOpenGroups((prev) => ({ ...prev, [grp.groupTitle]: !prev[grp.groupTitle] }))
              }
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 0.65,
                px: 1,
                py: 0.65,
                borderRadius: '8px',
                cursor: 'pointer',
                '&:hover': { bgcolor: isDark ? 'rgba(255,255,255,0.04)' : '#F3F6F9' },
              }}
            >
              {isOpen ? (
                <ExpandMoreRoundedIcon sx={{ fontSize: 18, color: '#3399FF' }} />
              ) : (
                <ChevronRightRoundedIcon sx={{ fontSize: 18, color: '#3399FF' }} />
              )}
              <Typography variant="subtitle2" sx={{ fontWeight: 700, fontSize: '0.84rem' }}>
                {grp.groupTitle}
              </Typography>
            </Box>

            <Collapse in={isOpen}>
              <Box
                sx={{
                  mt: 0.35,
                  mb: 0.75,
                  ml: 1.75,
                  borderLeft: '1px solid',
                  borderColor: 'divider',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 0.25,
                }}
              >
                {grp.items.map((item) => {
                  const selected = item.slug === draft.slug;
                  const customized = isArticleCustomized(
                    activeCompany.ticker,
                    activeDim.id,
                    item.slug,
                  );
                  return (
                    <Box
                      key={item.slug}
                      onClick={() => {
                        setMobileDrawerOpen(false);
                        navigate(`/studio/${activeDim.id}/${activeCompany.ticker}/${item.slug}`);
                      }}
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 1,
                        pl: 1.5,
                        pr: 1,
                        py: 0.68,
                        ml: '-1px',
                        borderLeft: '2px solid',
                        borderColor: selected ? '#007FFF' : 'transparent',
                        borderRadius: '0 8px 8px 0',
                        cursor: 'pointer',
                        bgcolor: selected
                          ? isDark
                            ? 'rgba(0,127,255,0.16)'
                            : '#EBF5FF'
                          : 'transparent',
                        color: selected ? 'primary.main' : 'text.secondary',
                        fontWeight: selected ? 700 : 500,
                        fontSize: '0.82rem',
                        '&:hover': {
                          bgcolor: isDark ? 'rgba(255,255,255,0.05)' : '#F3F6F9',
                        },
                      }}
                    >
                      <Typography noWrap sx={{ fontSize: '0.82rem', fontWeight: 'inherit', color: 'inherit' }}>
                        {item.navLabel}
                      </Typography>
                      {customized && (
                        <Box
                          title="已自定义编辑"
                          sx={{
                            width: 7,
                            height: 7,
                            borderRadius: '50%',
                            bgcolor: '#007FFF',
                            flexShrink: 0,
                          }}
                        />
                      )}
                    </Box>
                  );
                })}
              </Box>
            </Collapse>
          </Box>
        );
      })}
    </Box>
  );

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      {/* Sticky MUI Studio Top Header */}
      <Box
        component="header"
        sx={{
          position: 'sticky',
          top: 0,
          zIndex: 1100,
          minHeight: 60,
          px: { xs: 1.5, md: 2.5 },
          py: 0.75,
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 1.25,
          borderBottom: '1px solid',
          borderColor: 'divider',
          bgcolor: isDark ? 'rgba(15,18,20,0.92)' : 'rgba(255,255,255,0.92)',
          backdropFilter: 'blur(10px)',
        }}
      >
        {/* Left: Drawer Button + Logo + Studio Badge + Dimension & Company Selectors */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
          <IconButton
            size="small"
            onClick={() => setMobileDrawerOpen(true)}
            sx={{ display: { xs: 'inline-flex', md: 'none' } }}
            aria-label="展开页面树"
          >
            <MenuRoundedIcon fontSize="small" />
          </IconButton>

          <Box
            component={RouterLink}
            to="/"
            sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.85, textDecoration: 'none', color: 'text.primary' }}
          >
            <BrandMark size={26} />
            <Typography sx={{ fontWeight: 800, fontSize: '0.92rem', display: { xs: 'none', sm: 'inline' } }}>
              {isEn ? 'Content Studio' : '内容后台 Studio'}
            </Typography>
          </Box>

          {/* Dimension Select */}
          <Select
            size="small"
            value={activeDim.id}
            onChange={(e) =>
              navigate(`/studio/${e.target.value as DimensionId}/${activeCompany.ticker}`)
            }
            sx={{
              height: 34,
              borderRadius: '8px',
              fontSize: '0.83rem',
              fontWeight: 600,
              '.MuiOutlinedInput-notchedOutline': {
                borderColor: isDark ? 'rgba(194,224,255,0.16)' : '#DAE2ED',
              },
            }}
          >
            {DIMENSIONS.map((d) => (
              <MenuItem key={d.id} value={d.id} sx={{ fontSize: '0.84rem' }}>
                {isEn ? d.enName : d.name}
              </MenuItem>
            ))}
          </Select>

          {/* Company Select */}
          <Select
            size="small"
            value={activeCompany.ticker}
            onChange={(e) => navigate(`/studio/${activeDim.id}/${e.target.value}`)}
            sx={{
              height: 34,
              borderRadius: '8px',
              fontSize: '0.83rem',
              fontWeight: 600,
              fontFamily: '"IBM Plex Mono", "PingFang SC", sans-serif',
              '.MuiOutlinedInput-notchedOutline': {
                borderColor: isDark ? 'rgba(194,224,255,0.16)' : '#DAE2ED',
              },
            }}
          >
            {COMPANIES.map((c) => (
              <MenuItem key={c.ticker} value={c.ticker} sx={{ fontSize: '0.83rem' }}>
                {c.ticker} · {isEn ? c.enName : c.name}
              </MenuItem>
            ))}
          </Select>

          <Chip
            label={activeVersion.version}
            size="small"
            onClick={() => setNewVerOpen(true)}
            sx={{
              fontFamily: '"IBM Plex Mono", monospace',
              fontWeight: 700,
              fontSize: '0.74rem',
              bgcolor: isDark ? 'rgba(0,127,255,0.16)' : '#EBF5FF',
              color: 'primary.main',
              cursor: 'pointer',
            }}
          />
        </Box>

        {/* Right: Mode Switcher + Export + Preview + Publish */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {/* View Mode Segmented Control */}
          <Paper
            elevation={0}
            sx={{
              display: { xs: 'none', sm: 'inline-flex' },
              p: 0.35,
              borderRadius: '9px',
              border: '1px solid',
              borderColor: 'divider',
              bgcolor: isDark ? '#0F1214' : '#F3F6F9',
            }}
          >
            {[
              { id: 'edit' as const, label: isEn ? 'Edit' : '编辑' },
              { id: 'split' as const, label: isEn ? 'Split' : '分屏' },
              { id: 'preview' as const, label: isEn ? 'Preview' : '预览' },
            ].map((tab) => {
              const active = viewTab === tab.id;
              return (
                <ButtonBase
                  key={tab.id}
                  onClick={() => setViewTab(tab.id)}
                  sx={{
                    px: 1.35,
                    py: 0.45,
                    borderRadius: '6px',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    bgcolor: active ? (isDark ? '#1C242C' : '#FFFFFF') : 'transparent',
                    color: active ? 'primary.main' : 'text.secondary',
                  }}
                >
                  {tab.label}
                </ButtonBase>
              );
            })}
          </Paper>

          <Tooltip title="导出当前文章 JSON">
            <IconButton
              size="small"
              onClick={handleExportJson}
              sx={{
                width: 34,
                height: 34,
                borderRadius: '9px',
                border: '1px solid',
                borderColor: 'divider',
              }}
            >
              <DownloadRoundedIcon sx={{ fontSize: 18 }} />
            </IconButton>
          </Tooltip>

          <Button
            size="small"
            variant="outlined"
            endIcon={<OpenInNewRoundedIcon sx={{ fontSize: '15px !important' }} />}
            onClick={() =>
              navigate(`/docs/${activeDim.id}/${activeCompany.ticker}/${draft.slug}`)
            }
            sx={{
              height: 34,
              borderRadius: '8px',
              fontSize: '0.8rem',
              display: { xs: 'none', md: 'inline-flex' },
            }}
          >
            {isEn ? 'View Live' : '前台查看'}
          </Button>

          <Button
            size="small"
            variant="contained"
            startIcon={<PublishRoundedIcon sx={{ fontSize: '16px !important' }} />}
            onClick={handleSavePublish}
            sx={{ height: 34, px: 1.75, borderRadius: '8px', fontSize: '0.82rem', fontWeight: 700 }}
          >
            {isEn ? 'Save & Publish' : '保存发布'}
          </Button>

          <Tooltip title={isEn ? '切换为中文 (Chinese)' : 'Switch to English (英文)'}>
            <IconButton
              size="small"
              onClick={toggleLang}
              sx={{
                width: 34,
                height: 34,
                borderRadius: '9px',
                border: '1px solid',
                borderColor: 'divider',
                color: 'primary.main',
              }}
            >
              <TranslateRoundedIcon sx={{ fontSize: 18 }} />
            </IconButton>
          </Tooltip>

          <IconButton
            size="small"
            onClick={onToggleMode}
            sx={{
              width: 34,
              height: 34,
              borderRadius: '9px',
              border: '1px solid',
              borderColor: 'divider',
              color: 'primary.main',
            }}
          >
            {mode === 'light' ? (
              <DarkModeOutlinedIcon sx={{ fontSize: 18 }} />
            ) : (
              <LightModeOutlinedIcon sx={{ fontSize: 18 }} />
            )}
          </IconButton>
        </Box>
      </Box>

      {/* Mobile Page Tree Drawer */}
      <Drawer
        open={mobileDrawerOpen}
        onClose={() => setMobileDrawerOpen(false)}
        PaperProps={{
          style: { backgroundColor: isDark ? '#0F1214' : '#FFFFFF' },
          sx: { width: 290 },
        }}
      >
        {sidebarTree}
      </Drawer>

      {/* Main 3-Pane Studio Workspace */}
      <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
        {/* Left Page Tree Sidebar */}
        <Box
          sx={{
            display: { xs: 'none', md: 'block' },
            width: 258,
            flexShrink: 0,
            position: 'sticky',
            top: 60,
            height: 'calc(100vh - 60px)',
            overflowY: 'auto',
            borderRight: '1px solid',
            borderColor: 'divider',
          }}
        >
          {sidebarTree}
        </Box>

        {/* Center Editor / Split / Live Preview Area */}
        <Box
          sx={{
            flex: 1,
            minWidth: 0,
            display: 'grid',
            gridTemplateColumns:
              viewTab === 'split'
                ? { xs: '1fr', lg: 'minmax(0, 1fr) minmax(0, 1fr)' }
                : 'minmax(0, 1fr)',
          }}
        >
          {/* Structured Form Editor Column */}
          {(viewTab === 'edit' || viewTab === 'split') && (
            <Box
              sx={{
                maxWidth: viewTab === 'edit' ? 880 : 'none',
                width: '100%',
                mx: 'auto',
                p: { xs: 2, sm: 3.5 },
                borderRight: viewTab === 'split' ? { lg: '1px solid' } : 'none',
                borderColor: 'divider',
                display: 'flex',
                flexDirection: 'column',
                gap: 3,
              }}
            >
              {/* Card 1: Basic Metadata */}
              <Paper
                elevation={0}
                sx={{
                  p: 2.5,
                  borderRadius: '14px',
                  border: '1px solid',
                  borderColor: 'divider',
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
                    文章基础信息与目录属性
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <Typography variant="caption" sx={{ fontWeight: 600, color: 'text.secondary' }}>
                      NEW 标签
                    </Typography>
                    <Switch
                      size="small"
                      checked={Boolean(draft.isNew)}
                      onChange={(e) => setDraft({ ...draft, isNew: e.target.checked })}
                    />
                  </Box>
                </Box>

                <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '2fr 1fr' }, gap: 2, mb: 2 }}>
                  <Box>
                    <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.secondary', mb: 0.5, display: 'block' }}>
                      文章主标题
                    </Typography>
                    <InputBase
                      value={draft.title}
                      onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                      sx={{ ...inputSx, fontWeight: 700, fontSize: '0.95rem' }}
                    />
                  </Box>
                  <Box>
                    <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.secondary', mb: 0.5, display: 'block' }}>
                      左侧菜单短标题
                    </Typography>
                    <InputBase
                      value={draft.navLabel}
                      onChange={(e) => setDraft({ ...draft, navLabel: e.target.value })}
                      sx={inputSx}
                    />
                  </Box>
                </Box>

                <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2, mb: 2 }}>
                  <Box>
                    <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.secondary', mb: 0.5, display: 'block' }}>
                      所属左侧目录分组
                    </Typography>
                    <Select
                      fullWidth
                      size="small"
                      value={draft.group}
                      onChange={(e) => setDraft({ ...draft, group: e.target.value })}
                      sx={{ borderRadius: '8px', fontSize: '0.85rem' }}
                    >
                      {DEFAULT_GROUPS.map((g) => (
                        <MenuItem key={g} value={g} sx={{ fontSize: '0.85rem' }}>
                          {g}
                        </MenuItem>
                      ))}
                    </Select>
                  </Box>
                  <Box>
                    <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.secondary', mb: 0.5, display: 'block' }}>
                      字数体量标注
                    </Typography>
                    <InputBase
                      value={draft.wordCount}
                      onChange={(e) => setDraft({ ...draft, wordCount: e.target.value })}
                      sx={inputSx}
                    />
                  </Box>
                </Box>

                <Box sx={{ mb: 2 }}>
                  <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.secondary', mb: 0.5, display: 'block' }}>
                    核心导语摘要
                  </Typography>
                  <InputBase
                    multiline
                    minRows={2}
                    value={draft.subtitle}
                    onChange={(e) => setDraft({ ...draft, subtitle: e.target.value })}
                    sx={inputSx}
                  />
                </Box>

                <Box>
                  <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.secondary', mb: 0.5, display: 'block' }}>
                    一手财报与数据溯源说明
                  </Typography>
                  <InputBase
                    value={draft.sourceNote}
                    onChange={(e) => setDraft({ ...draft, sourceNote: e.target.value })}
                    sx={inputSx}
                  />
                </Box>
              </Paper>

              {/* Card 2: KPI Metrics Editor */}
              <Paper
                elevation={0}
                sx={{
                  p: 2.5,
                  borderRadius: '14px',
                  border: '1px solid',
                  borderColor: 'divider',
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.75 }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
                    顶部核心指标卡片 ({draft.kpis.length})
                  </Typography>
                  <Button
                    size="small"
                    startIcon={<AddRoundedIcon />}
                    onClick={() =>
                      setDraft({
                        ...draft,
                        kpis: [...draft.kpis, { label: '新指标', value: '--', note: '备注说明' }],
                      })
                    }
                  >
                    新增指标
                  </Button>
                </Box>

                <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 1.5 }}>
                  {draft.kpis.map((kpi, kIdx) => (
                    <Paper
                      key={kIdx}
                      elevation={0}
                      sx={{
                        p: 1.5,
                        borderRadius: '10px',
                        border: '1px solid',
                        borderColor: 'divider',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 0.85,
                      }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <InputBase
                          value={kpi.label}
                          placeholder="指标名"
                          onChange={(e) => {
                            const next = [...draft.kpis];
                            next[kIdx] = { ...kpi, label: e.target.value };
                            setDraft({ ...draft, kpis: next });
                          }}
                          sx={{ ...inputSx, py: 0.5, fontSize: '0.8rem' }}
                        />
                        {draft.kpis.length > 1 && (
                          <IconButton
                            size="small"
                            onClick={() =>
                              setDraft({
                                ...draft,
                                kpis: draft.kpis.filter((_, i) => i !== kIdx),
                              })
                            }
                          >
                            <DeleteOutlineRoundedIcon sx={{ fontSize: 16 }} />
                          </IconButton>
                        )}
                      </Box>
                      <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1 }}>
                        <InputBase
                          value={kpi.value}
                          placeholder="数值"
                          onChange={(e) => {
                            const next = [...draft.kpis];
                            next[kIdx] = { ...kpi, value: e.target.value };
                            setDraft({ ...draft, kpis: next });
                          }}
                          sx={{ ...inputSx, py: 0.5, fontWeight: 800, color: 'primary.main' }}
                        />
                        <InputBase
                          value={kpi.note ?? ''}
                          placeholder="附注"
                          onChange={(e) => {
                            const next = [...draft.kpis];
                            next[kIdx] = { ...kpi, note: e.target.value };
                            setDraft({ ...draft, kpis: next });
                          }}
                          sx={{ ...inputSx, py: 0.5, fontSize: '0.78rem' }}
                        />
                      </Box>
                    </Paper>
                  ))}
                </Box>
              </Paper>

              {/* Card 3: Chapters / Sections List */}
              <Box>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
                    正文章节与目录锚点 ({draft.sections.length} 节)
                  </Typography>
                  <Button variant="outlined" size="small" startIcon={<AddRoundedIcon />} onClick={addSection}>
                    新增章节
                  </Button>
                </Box>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.75 }}>
                  {draft.sections.map((sec, sIdx) => (
                    <StudioSectionEditor
                      key={sec.id + sIdx}
                      section={sec}
                      index={sIdx}
                      total={draft.sections.length}
                      onChange={(updatedSec) => updateSection(sIdx, updatedSec)}
                      onMoveUp={() => moveSection(sIdx, sIdx - 1)}
                      onMoveDown={() => moveSection(sIdx, sIdx + 1)}
                      onDelete={() => deleteSection(sIdx)}
                    />
                  ))}
                </Box>

                <Button
                  fullWidth
                  variant="outlined"
                  startIcon={<AddRoundedIcon />}
                  onClick={addSection}
                  sx={{ mt: 2, py: 1.25, borderRadius: '12px', borderStyle: 'dashed', fontWeight: 700 }}
                >
                  在末尾新增章节模块
                </Button>
              </Box>
            </Box>
          )}

          {/* Live Front-End Preview Column */}
          {(viewTab === 'preview' || viewTab === 'split') && (
            <Box
              sx={{
                bgcolor: isDark ? '#0B0E11' : '#FAFBFC',
                minWidth: 0,
              }}
            >
              <ArticleContent
                company={activeCompany}
                dimensionId={activeDim.id}
                article={draft}
                activeVersion={{ ...activeVersion, changelog: versionLogDraft }}
              />
            </Box>
          )}
        </Box>

        {/* Right Inspector Sidebar: Release Version Manager & Live TOC (xl+ in edit mode) */}
        {viewTab === 'edit' && (
          <Box
            component="aside"
            sx={{
              display: { xs: 'none', lg: 'block' },
              width: 276,
              flexShrink: 0,
              position: 'sticky',
              top: 60,
              maxHeight: 'calc(100vh - 60px)',
              overflowY: 'auto',
              p: 2.5,
              borderLeft: '1px solid',
              borderColor: 'divider',
            }}
          >
            {/* Version Release Card */}
            <Paper
              elevation={0}
              sx={{
                p: 2,
                mb: 2.5,
                borderRadius: '12px',
                border: '1px solid',
                borderColor: 'divider',
                bgcolor: isDark ? 'rgba(255,255,255,0.02)' : '#F8FAFC',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 800 }}>
                  版本管理 ({activeCompany.ticker})
                </Typography>
                <Chip
                  label={activeVersion.version}
                  size="small"
                  sx={{
                    height: 20,
                    fontFamily: '"IBM Plex Mono", monospace',
                    fontSize: '0.68rem',
                    fontWeight: 700,
                    bgcolor: isDark ? 'rgba(4,120,87,0.22)' : '#ECFDF5',
                    color: isDark ? '#6EE7B7' : '#047857',
                  }}
                />
              </Box>

              <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 0.75 }}>
                当前最新版发版说明：
              </Typography>
              <InputBase
                multiline
                minRows={3}
                value={versionLogDraft}
                onChange={(e) => setVersionLogDraft(e.target.value)}
                sx={{ ...inputSx, fontSize: '0.78rem', mb: 1.5 }}
              />

              <Button
                fullWidth
                size="small"
                variant="outlined"
                startIcon={<NewReleasesOutlinedIcon sx={{ fontSize: 16 }} />}
                onClick={() => setNewVerOpen(true)}
                sx={{ borderRadius: '8px', fontWeight: 700 }}
              >
                发布新版本 (如 v20261129Q4)
              </Button>
            </Paper>

            {/* Live TOC Outline Jump */}
            <Typography
              variant="overline"
              sx={{
                display: 'block',
                fontSize: '0.7rem',
                fontWeight: 800,
                letterSpacing: '0.09em',
                color: 'text.secondary',
                mb: 1,
              }}
            >
              本篇章节大纲预览 ({draft.sections.length})
            </Typography>
            <Box
              sx={{
                borderLeft: '1px solid',
                borderColor: 'divider',
                display: 'flex',
                flexDirection: 'column',
                gap: 0.4,
                mb: 3,
              }}
            >
              {draft.sections.map((sec) => (
                <Box
                  key={sec.id}
                  onClick={() =>
                    document
                      .getElementById(`studio-sec-${sec.id}`)
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }
                  sx={{
                    pl: 1.5,
                    py: 0.45,
                    fontSize: '0.78rem',
                    color: 'text.secondary',
                    cursor: 'pointer',
                    '&:hover': { color: 'primary.main' },
                  }}
                >
                  {sec.title}
                </Box>
              ))}
            </Box>

            <Divider sx={{ mb: 2 }} />

            <Button
              fullWidth
              size="small"
              color="inherit"
              startIcon={<RestartAltRoundedIcon sx={{ fontSize: 17 }} />}
              onClick={handleResetDefault}
              sx={{ color: 'text.secondary', fontSize: '0.78rem' }}
            >
              恢复本页默认模板
            </Button>
          </Box>
        )}
      </Box>

      {/* Dialog 1: Create New Sub-Page */}
      <Dialog
        open={newPageOpen}
        onClose={() => setNewPageOpen(false)}
        maxWidth="xs"
        fullWidth
        PaperProps={{
          style: { backgroundColor: isDark ? '#141A1F' : '#FFFFFF' },
          sx: { borderRadius: '14px', p: 2.5 },
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: 800, mb: 0.5 }}>
          新建详情子页
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2.5 }}>
          将在 {activeCompany.ticker} ·「{activeDim.name}」下新增一篇独立详情页面。
        </Typography>

        <Typography variant="caption" sx={{ fontWeight: 700, mb: 0.5, display: 'block' }}>
          所属左侧分组
        </Typography>
        <Select
          fullWidth
          size="small"
          value={newPageGroup}
          onChange={(e) => setNewPageGroup(e.target.value)}
          sx={{ mb: 2, borderRadius: '8px' }}
        >
          {DEFAULT_GROUPS.map((g) => (
            <MenuItem key={g} value={g}>
              {g}
            </MenuItem>
          ))}
        </Select>

        <Typography variant="caption" sx={{ fontWeight: 700, mb: 0.5, display: 'block' }}>
          页面短标题（左侧菜单名称）
        </Typography>
        <InputBase
          autoFocus
          value={newPageNavLabel}
          onChange={(e) => setNewPageNavLabel(e.target.value)}
          placeholder="例如：供应链成本拆解与调研纪要"
          sx={{ ...inputSx, mb: 3 }}
        />

        <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
          <Button onClick={() => setNewPageOpen(false)}>取消</Button>
          <Button variant="contained" onClick={handleCreatePage}>
            创建并编辑
          </Button>
        </Box>
      </Dialog>

      {/* Dialog 2: Publish New Company Version */}
      <Dialog
        open={newVerOpen}
        onClose={() => setNewVerOpen(false)}
        maxWidth="xs"
        fullWidth
        PaperProps={{
          style: { backgroundColor: isDark ? '#141A1F' : '#FFFFFF' },
          sx: { borderRadius: '14px', p: 2.5 },
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: 800, mb: 0.5 }}>
          发布 {activeCompany.ticker} 新版本快照
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2.5 }}>
          发布后将自动加入顶栏版本号切换菜单（原最新版自动转为历史归档）。
        </Typography>

        <Typography variant="caption" sx={{ fontWeight: 700, mb: 0.5, display: 'block' }}>
          版本号（建议格式 vYYYYMMDDQ#）
        </Typography>
        <InputBase
          value={newVerCode}
          onChange={(e) => setNewVerCode(e.target.value)}
          sx={{ ...inputSx, fontFamily: '"IBM Plex Mono", monospace', mb: 2 }}
        />

        <Typography variant="caption" sx={{ fontWeight: 700, mb: 0.5, display: 'block' }}>
          对应财报周期
        </Typography>
        <InputBase
          value={newVerPeriod}
          onChange={(e) => setNewVerPeriod(e.target.value)}
          placeholder="例如：2026 Q4"
          sx={{ ...inputSx, mb: 2 }}
        />

        <Typography variant="caption" sx={{ fontWeight: 700, mb: 0.5, display: 'block' }}>
          发版变更说明
        </Typography>
        <InputBase
          multiline
          minRows={3}
          value={newVerLog}
          onChange={(e) => setNewVerLog(e.target.value)}
          sx={{ ...inputSx, mb: 3 }}
        />

        <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
          <Button onClick={() => setNewVerOpen(false)}>取消</Button>
          <Button variant="contained" onClick={handlePublishNewVersion}>
            确认发布新版本
          </Button>
        </Box>
      </Dialog>

      {/* Save Confirmation Toast */}
      <Snackbar
        open={Boolean(toastMsg)}
        autoHideDuration={3200}
        onClose={() => setToastMsg(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert
          onClose={() => setToastMsg(null)}
          severity="success"
          variant="filled"
          sx={{ borderRadius: '10px', fontWeight: 600 }}
        >
          {toastMsg}
        </Alert>
      </Snackbar>
    </Box>
  );
}
