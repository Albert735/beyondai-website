import React from 'react'
import { HugeiconsIcon, type HugeiconsIconProps, type IconSvgElement } from '@hugeicons/react'
import {
  Alert02Icon,
  AlertCircleIcon,
  ArrowDown01Icon,
  ArrowLeft01Icon,
  ArrowLeft02Icon,
  ArrowRight01Icon,
  ArrowRight02Icon,
  ArrowUp01Icon,
  ArrowUpRight01Icon,
  Calendar03Icon,
  Call02Icon,
  Cancel01Icon,
  CancelCircleIcon,
  CheckmarkCircle02Icon,
  Clock01Icon,
  Copy01Icon,
  InformationCircleIcon,
  Link02Icon,
  Loading03Icon,
  Location01Icon,
  Mail01Icon,
  Menu01Icon,
  PauseIcon,
  PlayIcon,
  Search01Icon,
  SearchRemoveIcon,
  Tag01Icon,
  Tick02Icon,
  AiBrain01Icon,
  Briefcase01Icon,
  Building03Icon,
  CheckmarkBadge01Icon,
  Coins01Icon,
  Database01Icon,
  Globe02Icon,
  Hospital01Icon,
  Idea01Icon,
  JusticeScale01Icon,
  LanguageSkillIcon,
  MicroscopeIcon,
  Mortarboard01Icon,
  News01Icon,
  Rocket01Icon,
  SparklesIcon,
  UserGroupIcon,
  Megaphone01Icon,
  PackageIcon,
  QuillWrite01Icon,
} from '@hugeicons/core-free-icons'

import { cn } from '@/utilities/ui'

export type IconProps = Omit<HugeiconsIconProps, 'icon'>

const create = (icon: IconSvgElement, name: string) => {
  const Icon = ({ className, strokeWidth = 1.75, ...props }: IconProps) => (
    <HugeiconsIcon
      icon={icon}
      size={24}
      strokeWidth={strokeWidth}
      aria-hidden="true"
      className={cn(`icon icon-${name}`, className)}
      {...props}
    />
  )
  Icon.displayName = name
  return Icon
}

export const AlertCircle = create(AlertCircleIcon, 'alert-circle')
export const AlertTriangle = create(Alert02Icon, 'alert-triangle')
export const ArrowLeft = create(ArrowLeft02Icon, 'arrow-left')
export const ArrowRight = create(ArrowRight02Icon, 'arrow-right')
export const ArrowUpRight = create(ArrowUpRight01Icon, 'arrow-up-right')
export const CalendarDays = create(Calendar03Icon, 'calendar')
export const Check = create(Tick02Icon, 'check')
export const CheckCircle2 = create(CheckmarkCircle02Icon, 'check-circle')
export const ChevronDown = create(ArrowDown01Icon, 'chevron-down')
export const ChevronLeft = create(ArrowLeft01Icon, 'chevron-left')
export const ChevronRight = create(ArrowRight01Icon, 'chevron-right')
export const ChevronUp = create(ArrowUp01Icon, 'chevron-up')
export const Clock = create(Clock01Icon, 'clock')
export const Copy = create(Copy01Icon, 'copy')
export const Info = create(InformationCircleIcon, 'info')
export const Link2 = create(Link02Icon, 'link')
export const Loader2 = create(Loading03Icon, 'loader')
export const Mail = create(Mail01Icon, 'mail')
export const MapPin = create(Location01Icon, 'map-pin')
export const Menu = create(Menu01Icon, 'menu')
export const Pause = create(PauseIcon, 'pause')
export const Phone = create(Call02Icon, 'phone')
export const Play = create(PlayIcon, 'play')
export const Search = create(Search01Icon, 'search')
export const SearchX = create(SearchRemoveIcon, 'search-x')
export const Tag = create(Tag01Icon, 'tag')
export const X = create(Cancel01Icon, 'x')
export const XCircle = create(CancelCircleIcon, 'x-circle')
export const AiBrain = create(AiBrain01Icon, 'ai-brain')
export const Briefcase = create(Briefcase01Icon, 'briefcase')
export const Building = create(Building03Icon, 'building')
export const Badge = create(CheckmarkBadge01Icon, 'badge')
export const Coins = create(Coins01Icon, 'coins')
export const Database = create(Database01Icon, 'database')
export const Globe = create(Globe02Icon, 'globe')
export const Hospital = create(Hospital01Icon, 'hospital')
export const Idea = create(Idea01Icon, 'idea')
export const Justice = create(JusticeScale01Icon, 'justice')
export const Language = create(LanguageSkillIcon, 'language')
export const Microscope = create(MicroscopeIcon, 'microscope')
export const Mortarboard = create(Mortarboard01Icon, 'mortarboard')
export const News = create(News01Icon, 'news')
export const Rocket = create(Rocket01Icon, 'rocket')
export const Sparkles = create(SparklesIcon, 'sparkles')
export const UserGroup = create(UserGroupIcon, 'user-group')
export const Megaphone = create(Megaphone01Icon, 'megaphone')
export const Package = create(PackageIcon, 'package')
export const Quill = create(QuillWrite01Icon, 'quill')
