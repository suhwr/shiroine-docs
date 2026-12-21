import type { ComponentType } from 'react';
import {
  IconAdjustments,
  IconAlertCircle,
  IconAlertTriangle,
  IconArrowLeft,
  IconBrandYoutube,
  IconBriefcase,
  IconBuildingStore,
  IconCheck,
  IconChecks,
  IconChevronRight,
  IconCircleCheck,
  IconCircleX,
  IconClock,
  IconCode,
  IconCommand,
  IconCopy,
  IconCornerDownLeft,
  IconCpu,
  IconCrown,
  IconDeviceGamepad2,
  IconDice,
  IconDownload,
  IconExternalLink,
  IconFileText,
  IconGauge,
  IconHeart,
  IconHistory,
  IconInfoCircle,
  IconLayoutDashboard,
  IconMessage,
  IconMoodSmile,
  IconMoon,
  IconMovie,
  IconMusic,
  IconPhoto,
  IconPlayerPlay,
  IconRobot,
  IconRosetteDiscountCheck,
  IconSearch,
  IconShield,
  IconShoppingBag,
  IconStack2,
  IconSun,
  IconTerminal2,
  IconTool,
  IconUser,
  IconUsers,
  IconX,
  type IconProps,
} from '@tabler/icons-react';

export interface AppIconProps extends Omit<IconProps, 'stroke'> {
  size?: number | string;
  stroke?: number;
}

function wrap(Comp: ComponentType<IconProps>, name: string) {
  function TablerIcon({ size = 18, stroke = 1.75, ...props }: AppIconProps) {
    return <Comp size={size} stroke={stroke} {...props} />;
  }
  TablerIcon.displayName = name;
  return TablerIcon;
}

export const AlertCircle = wrap(IconAlertCircle, 'AlertCircle');
export const AlertTriangle = wrap(IconAlertTriangle, 'AlertTriangle');
export const ArrowLeft = wrap(IconArrowLeft, 'ArrowLeft');
export const BadgeCheck = wrap(IconRosetteDiscountCheck, 'BadgeCheck');
export const Bot = wrap(IconRobot, 'Bot');
export const Briefcase = wrap(IconBriefcase, 'Briefcase');
export const Check = wrap(IconCheck, 'Check');
export const CheckCheck = wrap(IconChecks, 'CheckCheck');
export const CheckCircle2 = wrap(IconCircleCheck, 'CheckCircle2');
export const ChevronRight = wrap(IconChevronRight, 'ChevronRight');
export const Clock = wrap(IconClock, 'Clock');
export const Code = wrap(IconCode, 'Code');
export const Command = wrap(IconCommand, 'Command');
export const Copy = wrap(IconCopy, 'Copy');
export const CornerDownLeft = wrap(IconCornerDownLeft, 'CornerDownLeft');
export const Cpu = wrap(IconCpu, 'Cpu');
export const Crown = wrap(IconCrown, 'Crown');
export const Dices = wrap(IconDice, 'Dices');
export const Download = wrap(IconDownload, 'Download');
export const ExternalLink = wrap(IconExternalLink, 'ExternalLink');
export const FileText = wrap(IconFileText, 'FileText');
export const Film = wrap(IconMovie, 'Film');
export const Gamepad2 = wrap(IconDeviceGamepad2, 'Gamepad2');
export const Gauge = wrap(IconGauge, 'Gauge');
export const Heart = wrap(IconHeart, 'Heart');
export const History = wrap(IconHistory, 'History');
export const Image = wrap(IconPhoto, 'Image');
export const Info = wrap(IconInfoCircle, 'Info');
export const Layers = wrap(IconStack2, 'Layers');
export const LayoutDashboard = wrap(IconLayoutDashboard, 'LayoutDashboard');
export const MessageSquare = wrap(IconMessage, 'MessageSquare');
export const Moon = wrap(IconMoon, 'Moon');
export const Music = wrap(IconMusic, 'Music');
export const Play = wrap(IconPlayerPlay, 'Play');
export const Search = wrap(IconSearch, 'Search');
export const Shield = wrap(IconShield, 'Shield');
export const ShoppingBag = wrap(IconShoppingBag, 'ShoppingBag');
export const Sliders = wrap(IconAdjustments, 'Sliders');
export const Smile = wrap(IconMoodSmile, 'Smile');
export const Store = wrap(IconBuildingStore, 'Store');
export const Sun = wrap(IconSun, 'Sun');
export const Terminal = wrap(IconTerminal2, 'Terminal');
export const User = wrap(IconUser, 'User');
export const Users = wrap(IconUsers, 'Users');
export const Wrench = wrap(IconTool, 'Wrench');
export const X = wrap(IconX, 'X');
export const XCircle = wrap(IconCircleX, 'XCircle');
export const YoutubeLogo = wrap(IconBrandYoutube, 'YoutubeLogo');
