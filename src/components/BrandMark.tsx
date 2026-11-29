import Box from '@mui/material/Box';
import WidgetsOutlinedIcon from '@mui/icons-material/WidgetsOutlined';
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined';
import HubOutlinedIcon from '@mui/icons-material/HubOutlined';
import Diversity3OutlinedIcon from '@mui/icons-material/Diversity3Outlined';
import BarChartRoundedIcon from '@mui/icons-material/BarChartRounded';
import ApartmentOutlinedIcon from '@mui/icons-material/ApartmentOutlined';
import WorkspacePremiumOutlinedIcon from '@mui/icons-material/WorkspacePremiumOutlined';
import GridViewOutlinedIcon from '@mui/icons-material/GridViewOutlined';
import ArchiveOutlinedIcon from '@mui/icons-material/ArchiveOutlined';
import type { AnalysisDimension, ExtendedModule } from '../data/dimensions';

export function BrandMark({ size = 28 }: { size?: number }) {
  return (
    <Box
      component="span"
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: size,
        height: size,
        flexShrink: 0,
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M3 7.5L11.5 12.5V22.5L7.5 20.1V14.8L3 12.1V7.5Z"
          fill="#007FFF"
        />
        <path
          d="M29 7.5L16 15.1L3 7.5L7 5.2L16 10.5L25 5.2L29 7.5Z"
          fill="#3399FF"
        />
        <path
          d="M29 12.1V21.5L16 29L12 26.7L25 19.2V14.5L29 12.1Z"
          fill="#0059B2"
        />
        <path
          d="M21 16.8V21.5L16 24.4V19.7L21 16.8Z"
          fill="#007FFF"
        />
      </svg>
    </Box>
  );
}

export function DimensionIcon({
  iconKey,
  fontSize = 'small',
  color,
}: {
  iconKey: AnalysisDimension['iconKey'];
  fontSize?: 'small' | 'medium';
  color?: string;
}) {
  const sx = { fontSize: fontSize === 'small' ? 20 : 22, color: color ?? '#007FFF' };
  switch (iconKey) {
    case 'products':
      return <WidgetsOutlinedIcon sx={sx} />;
    case 'executives':
      return <GroupsOutlinedIcon sx={sx} />;
    case 'business':
      return <HubOutlinedIcon sx={sx} />;
    case 'culture':
      return <Diversity3OutlinedIcon sx={sx} />;
    case 'financial':
      return <BarChartRoundedIcon sx={sx} />;
  }
}

export function ExtendedModuleIcon({
  iconKey,
}: {
  iconKey: ExtendedModule['iconKey'];
}) {
  const sx = { fontSize: 19, color: '#007FFF' };
  switch (iconKey) {
    case 'companies':
      return <ApartmentOutlinedIcon sx={sx} />;
    case 'masters':
      return <WorkspacePremiumOutlinedIcon sx={sx} />;
    case 'matrix':
      return <GridViewOutlinedIcon sx={sx} />;
    case 'archive':
      return <ArchiveOutlinedIcon sx={sx} />;
  }
}
