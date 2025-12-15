# PROMPT UNTUK AI: IMPLEMENTASI SIDEBAR VERTIKAL 100% SAMA DENGAN DASHBOARD

## 📋 OVERVIEW TUGAS
Anda diminta untuk mengimplementasikan sidebar vertikal (VerticalNav) yang **100% identik** dengan sidebar yang ada di halaman dashboard proyek referensi. Sidebar ini harus memiliki **SEMUA fitur KECUALI outlet selector**.

---

## 🎯 FITUR YANG HARUS DIIMPLEMENTASIKAN

### ✅ Fitur Wajib (Must Have):
1. **Header Navigation**
   - Logo aplikasi (SVG/Image)
   - Nama aplikasi (dinamis dari config)
   - Tombol collapse/pin sidebar (untuk desktop)
   - Tombol close (untuk mobile overlay)
   - Animasi transisi untuk collapse/expand

2. **ModuleNav Component**
   - Tabs horizontal untuk switch antar modul
   - Icon untuk setiap modul
   - Indicator "Coming Soon" untuk modul yang belum tersedia
   - Auto-redirect saat switch modul
   - Persist active module state

3. **Navigation Items**
   - Support untuk 3 tipe item:
     - **NavLink**: Link biasa dengan icon dan title
     - **NavGroup**: Grup dengan children (collapsible)
     - **NavSectionTitle**: Section title/heading
   - Perfect Scrollbar untuk smooth scrolling
   - Hover effects
   - Active state indication
   - Badge support untuk notifications
   - Multi-level nested groups (unlimited depth)
   - Permission-based rendering (CASL integration)

4. **Responsive Behavior**
   - Desktop (≥1280px): Fixed sidebar dengan collapse/expand
   - Tablet/Mobile (<1280px): Overlay sidebar
   - Smooth transitions
   - Backdrop overlay untuk mobile

5. **States & Interactions**
   - Collapsed state (mini sidebar, hanya icon)
   - Expanded state (full sidebar dengan text)
   - Hover state (auto-expand saat collapsed)
   - Active/Open states untuk groups
   - Scroll shadow indicator di bagian atas

6. **Animations & Transitions**
   - Slide animations untuk text saat collapse/expand
   - Smooth transitions untuk width changes
   - Group expand/collapse animations
   - Arrow rotation untuk groups
   - Fade effects untuk overlays

### ❌ Fitur Yang TIDAK Perlu:
- **Outlet Selector** (VAutocomplete untuk pilih outlet)

---

## 🏗️ STRUKTUR ALUR RENDER

```
App.vue
  ↓
Router (setupLayouts dari 'virtual:generated-layouts')
  ↓ (Membungkus semua route dengan layout)
  ↓
layouts/default.vue
  ↓ (Memilih layout berdasarkan configStore.appContentLayoutNav)
  ↓ (Jika Vertical → DefaultLayoutWithVerticalNav)
  ↓ (Jika Horizontal → DefaultLayoutWithHorizontalNav)
  ↓
layouts/components/DefaultLayoutWithVerticalNav.vue
  ├── Import navigation items dari '@/navigation/vertical/[module]'
  ├── Menggunakan <VerticalNavLayout :nav-items="navigation">
  ├── Slot navbar (Header bar dengan user profile, notifications, dll)
  └── RouterView untuk render halaman
  ↓
@layouts/components/VerticalNavLayout.vue
  ├── Setup reactive states (isOverlayNavActive, isLayoutOverlayVisible)
  ├── Handle window resize untuk responsive
  └── Render <VerticalNav> component
  ↓
@layouts/components/VerticalNav.vue
  ├── Render nav-header (logo, title, collapse buttons)
  ├── Render ModuleNav component
  ├── Render navigation items dengan PerfectScrollbar
  └── Resolve component type (Link, Group, atau SectionTitle)
```

---

## 🎨 STRUKTUR ALUR CSS/SCSS

```
main.ts
  ↓ (Import styles)
@core/scss/template/index.scss
  ↓ (Import semua module styles)
  ├── @core/scss/base/_vertical-nav.scss (Base styles)
  ├── @core/scss/template/_vertical-nav.scss (Template-specific styles)
  └── @core/scss/template/_variables.scss (Customizable variables)
  ↓
VerticalNav.vue, VerticalNavLink.vue, VerticalNavGroup.vue
  ↓ (Component-level scoped & global styles)
Rendered Sidebar di Browser
```

---

## 📁 STRUKTUR FILE YANG HARUS DIBUAT

```
src/
├── App.vue (sudah ada - pastikan sudah setup routing)
├── main.ts (pastikan import @core/scss/template/index.scss)
│
├── @layouts/
│   ├── components/
│   │   ├── VerticalNavLayout.vue ⭐ CORE LAYOUT
│   │   ├── VerticalNav.vue ⭐ MAIN SIDEBAR COMPONENT
│   │   ├── VerticalNavLink.vue ⭐ NAV LINK ITEM
│   │   ├── VerticalNavGroup.vue ⭐ NAV GROUP ITEM
│   │   ├── VerticalNavSectionTitle.vue ⭐ SECTION TITLE
│   │   ├── TransitionExpand.vue (untuk group animations)
│   │   ├── VNodeRenderer.tsx (untuk render dynamic icons)
│   │   └── ModuleNav.vue (untuk module tabs)
│   │
│   ├── stores/
│   │   └── config.ts (layout configuration store)
│   │
│   ├── types.ts (TypeScript interfaces)
│   ├── symbols.ts (injection keys)
│   ├── index.ts (exports)
│   └── utils.ts (utility functions)
│
├── layouts/
│   ├── default.vue (pilih layout vertikal/horizontal)
│   └── components/
│       ├── DefaultLayoutWithVerticalNav.vue ⭐ WRAPPER LAYOUT
│       ├── ModuleNav.vue (tabs untuk switch module)
│       ├── UserProfile.vue (navbar component)
│       ├── NavBarNotifications.vue (navbar component)
│       ├── NavbarThemeSwitcher.vue (navbar component)
│       ├── NavbarChatAI.vue (navbar component)
│       └── Footer.vue
│
├── navigation/
│   └── vertical/
│       ├── index.ts (main navigation export)
│       ├── sales.ts (sales module nav items)
│       ├── inventory.ts (inventory module nav items)
│       ├── product.ts (product module nav items)
│       ├── hr.ts (HR module nav items)
│       ├── production.ts (production module nav items)
│       ├── purchase.ts (purchase module nav items)
│       └── setting.ts (setting module nav items)
│
├── stores/
│   ├── navigationStore.ts (untuk manage active module & navigation)
│   └── authStore.ts (untuk user data)
│
└── @core/
    └── scss/
        ├── base/
        │   ├── _vertical-nav.scss ⭐ BASE STYLES
        │   ├── placeholders/
        │   │   └── _vertical-nav.scss
        │   └── mixins.scss
        │
        └── template/
            ├── index.scss ⭐ MAIN SCSS ENTRY
            ├── _vertical-nav.scss ⭐ TEMPLATE STYLES
            ├── _default-layout-w-vertical-nav.scss
            ├── _variables.scss ⭐ CUSTOMIZABLE VARS
            ├── placeholders/
            │   └── _vertical-nav.scss
            └── mixins.scss
```

---

## 💾 KODE LENGKAP SETIAP FILE

### 1. **@layouts/types.ts** (TypeScript Interfaces)

```typescript
export interface NavLink {
  title: string
  to?: string | { name: string }
  href?: string
  icon?: {
    icon: string
    size?: string
  }
  badgeContent?: string
  badgeClass?: string
  disable?: boolean
  action?: string
  subject?: string
  rules?: any[]
}

export interface NavGroup {
  title: string
  icon?: {
    icon: string
    size?: string
  }
  badgeContent?: string
  badgeClass?: string
  children: (NavLink | NavGroup)[]
  disable?: boolean
  action?: string
  subject?: string
}

export interface NavSectionTitle {
  heading: string
  action?: string
  subject?: string
}

export type VerticalNavItems = (NavLink | NavGroup | NavSectionTitle)[]
export type HorizontalNavItems = (NavLink | NavGroup)[]
```

---

### 2. **@layouts/symbols.ts** (Injection Keys)

```typescript
import type { InjectionKey, Ref } from 'vue'

export const injectionKeyIsVerticalNavHovered: InjectionKey<Ref<boolean>> = Symbol('isVerticalNavHovered')
```

---

### 3. **@layouts/utils.ts** (Utility Functions)

```typescript
import type { Router } from 'vue-router'
import type { NavGroup, NavLink } from './types'

export const openGroups = ref<string[]>([])

// Check if nav link is active
export const isNavLinkActive = (item: NavLink, router: Router): boolean => {
  if (item.to) {
    const route = router.resolve(item.to)
    return router.currentRoute.value.path === route.path
  }
  return false
}

// Check if nav group has active child
export const isNavGroupActive = (children: (NavLink | NavGroup)[], router: Router): boolean => {
  return children.some(child => {
    if ('to' in child) {
      return isNavLinkActive(child, router)
    }
    if ('children' in child) {
      return isNavGroupActive(child.children, router)
    }
    return false
  })
}

// Get computed nav link props
export const getComputedNavLinkToProp = (item: NavLink) => {
  if (item.to) {
    return { to: item.to }
  }
  if (item.href) {
    return { href: item.href, target: '_blank', rel: 'noopener noreferrer' }
  }
  return {}
}

// Get dynamic i18n props
export const getDynamicI18nProps = (value: string | undefined, tag: string) => {
  if (!value) return {}
  return { keypath: value, tag }
}
```

---

### 4. **@layouts/components/VerticalNav.vue** (Main Sidebar)

```vue
<script lang="ts" setup>
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'
import type { Component } from 'vue'
import ModuleNav from './ModuleNav.vue'
import { VNodeRenderer } from './VNodeRenderer'
import { layoutConfig } from '@layouts'
import { VerticalNavGroup, VerticalNavLink, VerticalNavSectionTitle } from '@layouts/components'
import { useLayoutConfigStore } from '@layouts/stores/config'
import { injectionKeyIsVerticalNavHovered } from '@layouts/symbols'
import type { NavGroup, NavLink, NavSectionTitle, VerticalNavItems } from '@layouts/types'

interface Props {
  tag?: string | Component
  navItems: VerticalNavItems
  isOverlayNavActive: boolean
  toggleIsOverlayNavActive: (value: boolean) => void
}

const props = withDefaults(defineProps<Props>(), {
  tag: 'aside',
})

const refNav = ref()
const isHovered = useElementHover(refNav)
provide(injectionKeyIsVerticalNavHovered, isHovered)

const configStore = useLayoutConfigStore()

const resolveNavItemComponent = (item: NavLink | NavSectionTitle | NavGroup): unknown => {
  if ('heading' in item)
    return VerticalNavSectionTitle
  if ('children' in item)
    return VerticalNavGroup
  return VerticalNavLink
}

// Close overlay when route changes
const route = useRoute()
watch(() => route.name, () => {
  props.toggleIsOverlayNavActive(false)
})

const isVerticalNavScrolled = ref(false)
const updateIsVerticalNavScrolled = (val: boolean) => isVerticalNavScrolled.value = val

const handleNavScroll = (evt: Event) => {
  isVerticalNavScrolled.value = (evt.target as HTMLElement).scrollTop > 0
}

const hideTitleAndIcon = configStore.isVerticalNavMini(isHovered)

const clientName = import.meta.env.VITE_APPS_CLIENT_NAME || 'Your App'
</script>

<template>
  <Component
    :is="props.tag"
    ref="refNav"
    class="layout-vertical-nav"
    :class="[
      {
        'overlay-nav': configStore.isLessThanOverlayNavBreakpoint,
        'hovered': isHovered,
        'visible': isOverlayNavActive,
        'scrolled': isVerticalNavScrolled,
      },
    ]"
  >
    <!-- 👉 Header -->
    <div class="nav-header">
      <slot name="nav-header">
        <RouterLink
          to="/"
          class="app-logo app-title-wrapper"
        >
          <VNodeRenderer
            :nodes="layoutConfig.app.logo"
            width="35"
          />

          <Transition name="vertical-nav-app-title">
            <h1
              v-show="!hideTitleAndIcon"
              class="app-logo-title"
            >
              {{ clientName }}
            </h1>
          </Transition>
        </RouterLink>

        <!-- Toggle buttons -->
        <Component
          :is="layoutConfig.app.iconRenderer || 'div'"
          v-show="configStore.isVerticalNavCollapsed"
          class="header-action d-none nav-unpin"
          :class="configStore.isVerticalNavCollapsed && 'd-lg-block'"
          v-bind="layoutConfig.icons.verticalNavUnPinned"
          @click="configStore.isVerticalNavCollapsed = !configStore.isVerticalNavCollapsed"
        />
        <Component
          :is="layoutConfig.app.iconRenderer || 'div'"
          v-show="!configStore.isVerticalNavCollapsed"
          class="header-action d-none nav-pin"
          :class="!configStore.isVerticalNavCollapsed && 'd-lg-block'"
          v-bind="layoutConfig.icons.verticalNavPinned"
          @click="configStore.isVerticalNavCollapsed = !configStore.isVerticalNavCollapsed"
        />
        <Component
          :is="layoutConfig.app.iconRenderer || 'div'"
          class="header-action d-lg-none"
          v-bind="layoutConfig.icons.close"
          @click="toggleIsOverlayNavActive(false)"
        />
      </slot>
    </div>

    <!-- 👉 Before Nav Items (ModuleNav) -->
    <slot name="before-nav-items">
      <div class="vertical-nav-items-shadow" />
      <div class="px-4 mb-4">
        <!-- ❌ OUTLET SELECTOR DIHAPUS - TIDAK PERLU -->
        <div>
          <ModuleNav />
        </div>
      </div>
    </slot>

    <!-- 👉 Navigation Items -->
    <slot
      name="nav-items"
      :update-is-vertical-nav-scrolled="updateIsVerticalNavScrolled"
    >
      <PerfectScrollbar
        :key="configStore.isAppRTL.toString()"
        tag="ul"
        class="nav-items"
        :options="{ wheelPropagation: false }"
        @ps-scroll-y="handleNavScroll"
      >
        <Component
          :is="resolveNavItemComponent(item)"
          v-for="(item, index) in navItems"
          :key="index"
          :item="item"
        />
      </PerfectScrollbar>
    </slot>
  </Component>
</template>

<style lang="scss" scoped>
.app-logo {
  display: flex;
  align-items: center;
  column-gap: 0.75rem;

  .app-logo-title {
    font-size: 1.375rem;
    font-weight: 700;
    letter-spacing: 0.25px;
    line-height: 1.5rem;
    text-transform: capitalize;
  }
}
</style>

<style lang="scss">
@use "@configured-variables" as variables;
@use "@layouts/styles/mixins";

.layout-vertical-nav {
  position: fixed;
  z-index: variables.$layout-vertical-nav-z-index;
  display: flex;
  flex-direction: column;
  block-size: 100%;
  inline-size: variables.$layout-vertical-nav-width;
  inset-block-start: 0;
  inset-inline-start: 0;
  transition: inline-size 0.25s ease-in-out, box-shadow 0.25s ease-in-out;
  will-change: transform, inline-size;

  .nav-header {
    display: flex;
    align-items: center;

    .header-action {
      cursor: pointer;

      @at-root {
        #{variables.$selector-vertical-nav-mini} .nav-header .header-action {
          &.nav-pin,
          &.nav-unpin {
            display: none !important;
          }
        }
      }
    }
  }

  .app-title-wrapper {
    margin-inline-end: auto;
  }

  .nav-items {
    block-size: 100%;
  }

  .nav-item-title {
    overflow: hidden;
    margin-inline-end: auto;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  // Collapsed state
  .layout-vertical-nav-collapsed & {
    &:not(.hovered) {
      inline-size: variables.$layout-vertical-nav-collapsed-width;
    }
  }
}

// Mobile overlay transition
@media (max-width: 1279px) {
  .layout-vertical-nav {
    &:not(.visible) {
      transform: translateX(-#{variables.$layout-vertical-nav-width});

      @include mixins.rtl {
        transform: translateX(variables.$layout-vertical-nav-width);
      }
    }

    transition: transform 0.25s ease-in-out;
  }
}
</style>
```

---

### 5. **@layouts/components/VerticalNavLink.vue** (Nav Link Component)

```vue
<script lang="ts" setup>
import { layoutConfig } from '@layouts'
import { useLayoutConfigStore } from '@layouts/stores/config'
import { getComputedNavLinkToProp, getDynamicI18nProps, isNavLinkActive } from '@layouts/utils'
import type { NavLink } from '@layouts/types'

interface CustomNavLink extends NavLink {
  rules?: any[]
}

defineProps<{
  item: CustomNavLink
}>()

const configStore = useLayoutConfigStore()
const hideTitleAndBadge = configStore.isVerticalNavMini()

// Simple permission check - customize based on your auth system
const isCanAccessRoute = (rules?: any[]) => {
  // Jika tidak ada rules, izinkan akses
  if (!rules || rules.length === 0) return true
  
  // TODO: Implement your permission logic here
  // Example: return authStore.can(rules)
  return true
}
</script>

<template>
  <li
    v-if="isCanAccessRoute(item.rules)"
    class="nav-link"
    :class="{ disabled: item.disable }"
  >
    <Component
      :is="item.to ? 'RouterLink' : 'a'"
      v-bind="getComputedNavLinkToProp(item)"
      :class="{ 'router-link-active router-link-exact-active': isNavLinkActive(item, $router) }"
    >
      <Component
        :is="layoutConfig.app.iconRenderer || 'div'"
        v-bind="item.icon || layoutConfig.verticalNav.defaultNavItemIconProps"
        class="nav-item-icon"
      />
      <TransitionGroup name="transition-slide-x">
        <!-- Title -->
        <Component
          :is="layoutConfig.app.i18n.enable ? 'i18n-t' : 'span'"
          v-show="!hideTitleAndBadge"
          key="title"
          class="nav-item-title"
          v-bind="getDynamicI18nProps(item.title, 'span')"
        >
          {{ item.title }}
        </Component>

        <!-- Badge -->
        <Component
          :is="layoutConfig.app.i18n.enable ? 'i18n-t' : 'span'"
          v-if="item.badgeContent"
          v-show="!hideTitleAndBadge"
          key="badge"
          class="nav-item-badge"
          :class="item.badgeClass"
          v-bind="getDynamicI18nProps(item.badgeContent, 'span')"
        >
          {{ item.badgeContent }}
        </Component>
      </TransitionGroup>
    </Component>
  </li>
</template>

<style lang="scss">
.layout-vertical-nav {
  .nav-link a {
    display: flex;
    align-items: center;
  }
}
</style>
```

---

### 6. **@layouts/components/VerticalNavGroup.vue** (Nav Group Component)

```vue
<script lang="ts" setup>
import { TransitionGroup } from 'vue'
import { layoutConfig } from '@layouts'
import { TransitionExpand, VerticalNavLink } from '@layouts/components'
import { useLayoutConfigStore } from '@layouts/stores/config'
import { injectionKeyIsVerticalNavHovered } from '@layouts/symbols'
import { getDynamicI18nProps, isNavGroupActive, openGroups } from '@layouts/utils'
import type { NavGroup } from '@layouts/types'

defineOptions({
  name: 'VerticalNavGroup',
})

const props = defineProps<{
  item: NavGroup
}>()

const route = useRoute()
const router = useRouter()
const configStore = useLayoutConfigStore()
const hideTitleAndBadge = configStore.isVerticalNavMini()

const isVerticalNavHovered = inject(injectionKeyIsVerticalNavHovered, ref(false))

const isGroupActive = ref(false)
const isGroupOpen = ref(false)

// Check if any child is open
const isAnyChildOpen = (children: NavGroup['children']): boolean => {
  return children.some(child => {
    let result = openGroups.value.includes(child.title)
    if ('children' in child)
      result = isAnyChildOpen(child.children) || result
    return result
  })
}

// Collapse all children
const collapseChildren = (children: NavGroup['children']) => {
  children.forEach(child => {
    if ('children' in child)
      collapseChildren(child.children)
    openGroups.value = openGroups.value.filter(group => group !== child.title)
  })
}

// Watch route changes
watch(() => route.path, () => {
  const isActive = isNavGroupActive(props.item.children, router)
  isGroupOpen.value = isActive && !configStore.isVerticalNavMini(isVerticalNavHovered).value
  isGroupActive.value = isActive
}, { immediate: true })

// Watch group open state
watch(isGroupOpen, (val: boolean) => {
  const grpIndex = openGroups.value.indexOf(props.item.title)

  if (val && grpIndex === -1) {
    openGroups.value.push(props.item.title)
  }
  else if (!val && grpIndex !== -1) {
    openGroups.value.splice(grpIndex, 1)
    collapseChildren(props.item.children)
  }
}, { immediate: true })

// Watch open groups for accordion behavior
watch(openGroups, val => {
  const lastOpenedGroup = val.at(-1)
  if (lastOpenedGroup === props.item.title)
    return

  const isActive = isNavGroupActive(props.item.children, router)
  if (isActive)
    return

  if (isAnyChildOpen(props.item.children))
    return

  isGroupOpen.value = isActive
  isGroupActive.value = isActive
}, { deep: true })

// Watch vertical nav mini state
watch(
  configStore.isVerticalNavMini(isVerticalNavHovered),
  val => {
    isGroupOpen.value = val ? false : isGroupActive.value
  },
)

// Simple permission check
const canViewNavMenuGroup = (item: NavGroup) => {
  // TODO: Implement your permission logic
  return true
}

const isMounted = useMounted()
</script>

<template>
  <li
    v-if="canViewNavMenuGroup(item)"
    class="nav-group"
    :class="[
      {
        active: isGroupActive,
        open: isGroupOpen,
        disabled: item.disable,
      },
    ]"
  >
    <div
      class="nav-group-label"
      @click="isGroupOpen = !isGroupOpen"
    >
      <Component
        :is="layoutConfig.app.iconRenderer || 'div'"
        v-bind="item.icon || layoutConfig.verticalNav.defaultNavItemIconProps"
        class="nav-item-icon"
      />
      
      <Component
        :is="isMounted ? TransitionGroup : 'div'"
        name="transition-slide-x"
        v-bind="!isMounted ? { class: 'd-flex align-center flex-grow-1' } : undefined"
      >
        <!-- Title -->
        <Component
          :is="layoutConfig.app.i18n.enable ? 'i18n-t' : 'span'"
          v-bind="getDynamicI18nProps(item.title, 'span')"
          v-show="!hideTitleAndBadge"
          key="title"
          class="nav-item-title"
        >
          {{ item.title }}
        </Component>

        <!-- Badge -->
        <Component
          :is="layoutConfig.app.i18n.enable ? 'i18n-t' : 'span'"
          v-bind="getDynamicI18nProps(item.badgeContent, 'span')"
          v-show="!hideTitleAndBadge"
          v-if="item.badgeContent"
          key="badge"
          class="nav-item-badge"
          :class="item.badgeClass"
        >
          {{ item.badgeContent }}
        </Component>

        <!-- Arrow -->
        <Component
          :is="layoutConfig.app.iconRenderer || 'div'"
          v-show="!hideTitleAndBadge"
          v-bind="layoutConfig.icons.chevronRight"
          key="arrow"
          class="nav-group-arrow"
        />
      </Component>
    </div>

    <TransitionExpand>
      <ul
        v-show="isGroupOpen"
        class="nav-group-children"
      >
        <Component
          :is="'children' in child ? 'VerticalNavGroup' : VerticalNavLink"
          v-for="child in item.children"
          :key="child.title"
          :item="child"
        />
      </ul>
    </TransitionExpand>
  </li>
</template>

<style lang="scss">
.layout-vertical-nav {
  .nav-group {
    &-label {
      display: flex;
      align-items: center;
      cursor: pointer;
    }
  }
}

.layout-vertical-nav .nav-item-title {
  overflow: visible;
  white-space: wrap;
}

.layout-nav-type-vertical .layout-vertical-nav .nav-link > :first-child,
.layout-nav-type-vertical .layout-vertical-nav .nav-group > :first-child {
  border-radius: 0.375rem;
  min-block-size: 2.375rem;
  block-size: unset!important;
  max-block-size: 5rem;
  margin-block-end: 0.375rem;
}
</style>
```

---

### 7. **@layouts/components/VerticalNavSectionTitle.vue**

```vue
<script lang="ts" setup>
import { layoutConfig } from '@layouts'
import { useLayoutConfigStore } from '@layouts/stores/config'
import { getDynamicI18nProps } from '@layouts/utils'
import type { NavSectionTitle } from '@layouts/types'

defineProps<{
  item: NavSectionTitle
}>()

const configStore = useLayoutConfigStore()
const shallRenderIcon = configStore.isVerticalNavMini()

// Simple permission check
const can = (action?: string, subject?: string) => {
  // TODO: Implement your permission logic
  return true
}
</script>

<template>
  <li
    v-if="can(item.action, item.subject)"
    class="nav-section-title"
  >
    <div class="title-wrapper">
      <Transition
        name="vertical-nav-section-title"
        mode="out-in"
      >
        <Component
          :is="shallRenderIcon ? layoutConfig.app.iconRenderer : layoutConfig.app.i18n.enable ? 'i18n-t' : 'span'"
          :key="shallRenderIcon"
          :class="shallRenderIcon ? 'placeholder-icon' : 'title-text'"
          v-bind="{ ...layoutConfig.icons.sectionTitlePlaceholder, ...getDynamicI18nProps(item.heading, 'span') }"
        >
          {{ !shallRenderIcon ? item.heading : null }}
        </Component>
      </Transition>
    </div>
  </li>
</template>
```

---

### 8. **@layouts/components/TransitionExpand.vue** (Expand Animation)

```vue
<script setup lang="ts">
function enter(el: Element) {
  const element = el as HTMLElement
  const width = getComputedStyle(element).width

  element.style.width = width
  element.style.position = 'absolute'
  element.style.visibility = 'hidden'
  element.style.height = 'auto'

  const height = getComputedStyle(element).height

  element.style.width = ''
  element.style.position = ''
  element.style.visibility = ''
  element.style.height = '0'

  // Force repaint
  // eslint-disable-next-line no-unused-expressions
  getComputedStyle(element).height

  requestAnimationFrame(() => {
    element.style.height = height
  })
}

function afterEnter(el: Element) {
  (el as HTMLElement).style.height = 'auto'
}

function leave(el: Element) {
  const element = el as HTMLElement
  const height = getComputedStyle(element).height

  element.style.height = height

  // Force repaint
  // eslint-disable-next-line no-unused-expressions
  getComputedStyle(element).height

  requestAnimationFrame(() => {
    element.style.height = '0'
  })
}
</script>

<template>
  <Transition
    name="expand"
    @enter="enter"
    @after-enter="afterEnter"
    @leave="leave"
  >
    <slot />
  </Transition>
</template>

<style lang="scss">
.expand-enter-active,
.expand-leave-active {
  overflow: hidden;
  transition: height 0.2s ease-in-out;
}

.expand-enter-from,
.expand-leave-to {
  height: 0;
}
</style>
```

---

### 9. **@layouts/components/VNodeRenderer.tsx** (Dynamic Icon Renderer)

```tsx
import type { VNode } from 'vue'

interface Props {
  nodes: VNode | string | (() => VNode)
  [key: string]: any
}

export const VNodeRenderer = defineComponent({
  name: 'VNodeRenderer',
  props: {
    nodes: {
      type: [Object, String, Function] as PropType<VNode | string | (() => VNode)>,
      required: true,
    },
  },
  setup(props) {
    return () => {
      if (typeof props.nodes === 'function') {
        return props.nodes()
      }
      return props.nodes
    }
  },
})
```

---

### 10. **@layouts/components/VerticalNavLayout.vue** (Layout Wrapper)

```vue
<script lang="ts">
import type { PropType } from 'vue'
import { VerticalNav } from '@layouts/components'
import { useLayoutConfigStore } from '@layouts/stores/config'
import type { VerticalNavItems } from '@layouts/types'

export default defineComponent({
  props: {
    navItems: {
      type: Array as PropType<VerticalNavItems>,
      required: true,
    },
    verticalNavAttrs: {
      type: Object as PropType<Record<string, null>>,
      default: () => ({}),
    },
  },
  setup(props, { slots }) {
    const { width: windowWidth } = useWindowSize()
    const configStore = useLayoutConfigStore()

    const isOverlayNavActive = ref(false)
    const isLayoutOverlayVisible = ref(false)
    const toggleIsOverlayNavActive = useToggle(isOverlayNavActive)

    // Sync overlay states
    syncRef(isOverlayNavActive, isLayoutOverlayVisible)

    // Hide overlay on window resize
    watch(windowWidth, () => {
      if (!configStore.isLessThanOverlayNavBreakpoint && isLayoutOverlayVisible.value)
        isLayoutOverlayVisible.value = false
    })

    return () => {
      const verticalNavAttrs = toRef(props, 'verticalNavAttrs')
      const { wrapper: verticalNavWrapper, wrapperProps: verticalNavWrapperProps, ...additionalVerticalNavAttrs } = verticalNavAttrs.value

      // Vertical nav
      const verticalNav = h(
        VerticalNav,
        { 
          isOverlayNavActive: isOverlayNavActive.value, 
          toggleIsOverlayNavActive, 
          navItems: props.navItems, 
          ...additionalVerticalNavAttrs 
        },
        {
          'nav-header': () => slots['vertical-nav-header']?.(),
          'before-nav-items': () => slots['before-vertical-nav-items']?.(),
        },
      )

      // Navbar
      const navbar = h(
        'header',
        { class: ['layout-navbar', { 'navbar-blur': configStore.isNavbarBlurEnabled }] },
        [
          h(
            'div',
            { class: 'navbar-content-container' },
            slots.navbar?.({
              toggleVerticalOverlayNavActive: toggleIsOverlayNavActive,
            }),
          ),
        ],
      )

      // Main content
      const main = h(
        'main',
        { class: 'layout-page-content' },
        h('div', { class: 'page-content-container' }, slots.default?.()),
      )

      // Footer
      const footer = h(
        'footer',
        { class: 'layout-footer' },
        [
          h(
            'div',
            { class: 'footer-content-container' },
            slots.footer?.(),
          ),
        ],
      )

      // Overlay
      const layoutOverlay = h(
        'div',
        {
          class: ['layout-overlay', { visible: isLayoutOverlayVisible.value }],
          onClick: () => { isLayoutOverlayVisible.value = !isLayoutOverlayVisible.value },
        },
      )

      return h(
        'div',
        { class: ['layout-wrapper', ...configStore._layoutClasses] },
        [
          verticalNavWrapper ? h(verticalNavWrapper, verticalNavWrapperProps, { default: () => verticalNav }) : verticalNav,
          h(
            'div',
            { class: 'layout-content-wrapper' },
            [
              navbar,
              main,
              footer,
            ],
          ),
          layoutOverlay,
        ],
      )
    }
  },
})
</script>

<style lang="scss">
@use "@configured-variables" as variables;
@use "@layouts/styles/placeholders";
@use "@layouts/styles/mixins";

.layout-wrapper.layout-nav-type-vertical {
  block-size: 100%;

  .layout-content-wrapper {
    display: flex;
    flex-direction: column;
    flex-grow: 1;
    min-block-size: 100dvh;
    transition: padding-inline-start 0.2s ease-in-out;
    will-change: padding-inline-start;

    @media screen and (min-width: 1280px) {
      padding-inline-start: variables.$layout-vertical-nav-width;
    }
  }

  .layout-navbar {
    z-index: variables.$layout-vertical-nav-layout-navbar-z-index;

    .navbar-content-container {
      block-size: variables.$layout-vertical-nav-navbar-height;
    }

    @at-root {
      .layout-wrapper.layout-nav-type-vertical {
        .layout-navbar {
          @if variables.$layout-vertical-nav-navbar-is-contained {
            @include mixins.boxed-content;
          }
          @else {
            .navbar-content-container {
              @include mixins.boxed-content;
            }
          }
        }
      }
    }
  }

  &.layout-navbar-sticky .layout-navbar {
    @extend %layout-navbar-sticky;
  }

  &.layout-navbar-hidden .layout-navbar {
    @extend %layout-navbar-hidden;
  }

  .layout-footer {
    @include mixins.boxed-content;
  }

  // Layout overlay
  .layout-overlay {
    position: fixed;
    z-index: variables.$layout-overlay-z-index;
    background-color: rgb(0 0 0 / 60%);
    cursor: pointer;
    inset: 0;
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.25s ease-in-out;
    will-change: transform;

    &.visible {
      opacity: 1;
      pointer-events: auto;
    }
  }

  // Collapsed nav
  &.layout-vertical-nav-collapsed .layout-content-wrapper {
    @media screen and (min-width: 1280px) {
      padding-inline-start: variables.$layout-vertical-nav-collapsed-width;
    }
  }

  // Content height fixed
  &.layout-content-height-fixed {
    .layout-content-wrapper {
      max-block-size: 100dvh;
    }

    .layout-page-content {
      display: flex;
      overflow: hidden;

      .page-content-container {
        inline-size: 100%;

        > :first-child {
          max-block-size: 100%;
          overflow-y: auto;
        }
      }
    }
  }
}
</style>
```

---

### 11. **layouts/components/DefaultLayoutWithVerticalNav.vue** (Main Layout)

```vue
<script lang="ts" setup>
import ModuleNav from './ModuleNav.vue'
import Footer from '@/layouts/components/Footer.vue'
import NavBarNotifications from '@/layouts/components/NavBarNotifications.vue'
import NavbarChatAI from '@/layouts/components/NavbarChatAI.vue'
import NavbarThemeSwitcher from '@/layouts/components/NavbarThemeSwitcher.vue'
import UserProfile from '@/layouts/components/UserProfile.vue'
import { useAuthStore } from '@/stores/authStore'
import { useNavigationStore } from '@/stores/navigationStore'
import { VerticalNavLayout } from '@layouts'

const router = useRouter()

// Loading indicator
const isFallbackStateActive = ref(false)
const refLoadingIndicator = ref<any>(null)

const authStore = useAuthStore()
const { userData } = storeToRefs(authStore)

watch([isFallbackStateActive, refLoadingIndicator], () => {
  if (isFallbackStateActive.value && refLoadingIndicator.value)
    refLoadingIndicator.value.fallbackHandle()

  if (!isFallbackStateActive.value && refLoadingIndicator.value)
    refLoadingIndicator.value.resolveHandle()
}, { immediate: true })

const navigationStore = useNavigationStore()
const { navigation } = storeToRefs(navigationStore)
</script>

<template>
  <VerticalNavLayout :nav-items="navigation">
    <!-- Navbar -->
    <template #navbar="{ toggleVerticalOverlayNavActive }">
      <div class="d-flex h-100 align-center">
        <IconBtn
          id="vertical-nav-toggle-btn"
          class="ms-n3 d-lg-none"
          @click="toggleVerticalOverlayNavActive(true)"
        >
          <VIcon
            size="26"
            icon="tabler-menu-2"
          />
        </IconBtn>
        <ModuleNav />

        <VSpacer />
        <span class="me-4 d-none d-md-block">
          {{ userData?.name || "" }}
        </span>
        <UserProfile class="me-2" />
        <NavbarChatAI class="me-2" />
        <NavBarNotifications class="me-2" />
        <NavbarThemeSwitcher />
      </div>
    </template>

    <AppLoadingIndicator ref="refLoadingIndicator" />

    <!-- Pages -->
    <slot name="router-view">
      <RouterView v-slot="{ Component }">
        <Suspense
          :timeout="0"
          @fallback="isFallbackStateActive = true"
          @resolve="isFallbackStateActive = false"
        >
          <Component :is="Component" />
        </Suspense>
      </RouterView>
    </slot>

    <!-- Footer -->
    <template #footer>
      <Footer />
    </template>
  </VerticalNavLayout>
</template>
```

---

### 12. **layouts/components/ModuleNav.vue** (Module Tabs)

```vue
<script setup lang="ts">
import { useDisplay } from 'vuetify/lib/framework.mjs'
import hrNavItems from '@/navigation/vertical/hr'
import inventoryNavItems from '@/navigation/vertical/inventory'
import productNavItems from '@/navigation/vertical/product'
import productionNavItems from '@/navigation/vertical/production'
import purchaseNavItems from '@/navigation/vertical/purchase'
import salesNavItems from '@/navigation/vertical/sales'
import settingNavItems from '@/navigation/vertical/setting'
import { useNavigationStore } from '@/stores/navigationStore'
import type { Module } from '@/types/utils'

const route = useRoute()
const router = useRouter()

const navigationStore = useNavigationStore()
const { setNavigation } = useNavigationStore()
const { activeModule } = storeToRefs(navigationStore)
const { mdAndUp } = useDisplay()

const isInitialLoad = ref(true)

// Module list - customize based on your modules
const MODULES: Module[] = [
  { 
    value: 'sales', 
    name: 'Sales', 
    icon: 'tabler-shopping-cart', 
    redirect: '/sales/dashboard',
    status: 'active'
  },
  { 
    value: 'inventory', 
    name: 'Inventory', 
    icon: 'tabler-package', 
    redirect: '/inventory/dashboard',
    status: 'active'
  },
  { 
    value: 'product', 
    name: 'Product', 
    icon: 'tabler-box', 
    redirect: '/product/dashboard',
    status: 'active'
  },
  { 
    value: 'production', 
    name: 'Production', 
    icon: 'tabler-tools', 
    redirect: '/production/dashboard',
    status: 'coming-soon'
  },
  { 
    value: 'purchase', 
    name: 'Purchase', 
    icon: 'tabler-file-invoice', 
    redirect: '/purchase/dashboard',
    status: 'active'
  },
  { 
    value: 'hr', 
    name: 'HR', 
    icon: 'tabler-users', 
    redirect: '/hr/dashboard',
    status: 'active'
  },
  { 
    value: 'setting', 
    name: 'Setting', 
    icon: 'tabler-settings', 
    redirect: '/setting/dashboard',
    status: 'active'
  },
]

const updateNavigation = (module: Module) => {
  switch (module.value) {
    case 'product': setNavigation(productNavItems)
      break
    case 'inventory': setNavigation(inventoryNavItems)
      break
    case 'sales': setNavigation(salesNavItems)
      break
    case 'setting': setNavigation(settingNavItems)
      break
    case 'hr': setNavigation(hrNavItems)
      break
    case 'production': setNavigation(productionNavItems)
      break
    case 'purchase': setNavigation(purchaseNavItems)
      break
    default: setNavigation([])
  }
}

// Watch module changes
watch(activeModule, async (newModule, oldModule) => {
  if (!newModule || newModule === oldModule)
    return

  updateNavigation(newModule)

  // Redirect only if not initial load
  if (!isInitialLoad.value && newModule.redirect) {
    await nextTick()
    router.push(newModule.redirect)
  }

  if (isInitialLoad.value)
    isInitialLoad.value = false
})

// Initialize on mount
onMounted(() => {
  const moduleName = route.path.split('/')[1]
  const foundModule = MODULES.find(m => m.value === moduleName)

  if (foundModule) {
    activeModule.value = foundModule
    updateNavigation(foundModule)
  }

  isInitialLoad.value = true
})

const onModuleChange = (value: Module) => {
  isInitialLoad.value = false
  activeModule.value = value
}
</script>

<template>
  <VTabs
    v-if="mdAndUp"
    class="v-tabs-pill"
    align-tabs="center"
    show-arrows
    center-active
    :model-value="activeModule"
  >
    <VTab
      v-for="module in MODULES"
      :key="module.value"
      :value="module"
      color="primary"
      :prepend-icon="module.icon"
      variant="flat"
      size="small"
      :disabled="module.status === 'coming-soon'"
      @click="onModuleChange(module)"
    >
      <div class="d-flex align-center justify-center flex-column">
        <span>{{ module.name }}</span>
        <span
          v-if="module.status === 'coming-soon'"
          class="text-xs text-warning"
        >
          Coming Soon
        </span>
      </div>
    </VTab>
  </VTabs>
</template>
```

---

### 13. **navigation/vertical/sales.ts** (Example Navigation Items)

```typescript
import type { VerticalNavItems } from '@layouts/types'

export default [
  {
    heading: 'Dashboard',
  },
  {
    title: 'Dashboard',
    icon: { icon: 'tabler-smart-home' },
    to: '/sales/dashboard',
    rules: [{ action: 'manage', subject: 'default' }],
  },
  {
    heading: 'Sales',
  },
  {
    title: 'Orders',
    icon: { icon: 'tabler-receipt' },
    children: [
      {
        title: 'All Orders',
        to: '/sales/orders',
        rules: [{ action: 'read', subject: 'orders' }],
      },
      {
        title: 'Pending',
        to: '/sales/orders/pending',
        badgeContent: '5',
        badgeClass: 'bg-error',
        rules: [{ action: 'read', subject: 'orders' }],
      },
    ],
  },
  {
    title: 'Customers',
    icon: { icon: 'tabler-users' },
    to: '/sales/customers',
    rules: [{ action: 'read', subject: 'customers' }],
  },
  {
    heading: 'Reports',
  },
  {
    title: 'Analytics',
    icon: { icon: 'tabler-chart-bar' },
    to: '/sales/analytics',
    rules: [{ action: 'read', subject: 'reports' }],
  },
] as VerticalNavItems
```

---

### 14. **stores/navigationStore.ts** (Navigation State Management)

```typescript
import { defineStore } from 'pinia'
import type { VerticalNavItems } from '@layouts/types'
import type { Module } from '@/types/utils'

export const useNavigationStore = defineStore('navigation', () => {
  const navigation = ref<VerticalNavItems>([])
  const activeModule = ref<Module | null>(null)

  const setNavigation = (items: VerticalNavItems) => {
    navigation.value = items
  }

  const setActiveModule = (module: Module) => {
    activeModule.value = module
  }

  return {
    navigation,
    activeModule,
    setNavigation,
    setActiveModule,
  }
})
```

---

### 15. **@core/scss/base/_vertical-nav.scss** (Base SCSS Styles)

```scss
@use "@core/scss/base/placeholders" as *;
@use "@core/scss/template/placeholders" as *;
@use "@layouts/styles/mixins" as layoutsMixins;
@use "@configured-variables" as variables;
@use "@core/scss/base/mixins" as mixins;
@use "vuetify/lib/styles/tools/states" as vuetifyStates;

.layout-nav-type-vertical {
  .layout-vertical-nav {
    $sl-layout-nav-type-vertical: &;

    @extend %nav;

    @at-root {
      .layout-vertical-nav-collapsed#{$sl-layout-nav-type-vertical}.hovered {
        @include mixins.elevation(6);
      }
    }

    background-color: variables.$vertical-nav-background-color;

    // Nav header
    .nav-header {
      overflow: hidden;
      padding: variables.$vertical-nav-header-padding;
      margin-inline: variables.$vertical-nav-header-inline-spacing;
      min-block-size: variables.$vertical-nav-header-height;

      .app-logo {
        flex-shrink: 0;
        transition: transform 0.25s ease-in-out;

        @at-root {
          .layout-vertical-nav-collapsed#{$sl-layout-nav-type-vertical}:not(.hovered) .nav-header .app-logo {
            transform: translateX(variables.$vertical-nav-header-logo-translate-x-when-vertical-nav-mini);

            @include layoutsMixins.rtl {
              transform: translateX(-(variables.$vertical-nav-header-logo-translate-x-when-vertical-nav-mini));
            }
          }
        }
      }

      .header-action {
        @extend %nav-header-action;
      }
    }

    // Nav items shadow
    .vertical-nav-items-shadow {
      position: absolute;
      z-index: 1;
      background:
        linear-gradient(
          rgb(#{variables.$vertical-nav-background-color-rgb}) 5%,
          rgba(#{variables.$vertical-nav-background-color-rgb}, 75%) 45%,
          rgba(#{variables.$vertical-nav-background-color-rgb}, 20%) 80%,
          transparent
        );
      block-size: 55px;
      inline-size: 100%;
      inset-block-start: calc(#{variables.$vertical-nav-header-height} - 2px);
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.15s ease-in-out;
      will-change: opacity;

      @include layoutsMixins.rtl {
        transform: translateX(8px);
      }
    }

    &.scrolled {
      .vertical-nav-items-shadow {
        opacity: 1;
      }
    }

    .ps__rail-y {
      z-index: 1;
    }

    // Nav section title
    .nav-section-title {
      @extend %vertical-nav-item;
      @extend %vertical-nav-section-title;

      margin-block-end: variables.$vertical-nav-section-title-mb;

      &:not(:first-child) {
        margin-block-start: variables.$vertical-nav-section-title-mt;
      }

      .placeholder-icon {
        margin-inline: auto;
      }
    }

    .nav-item-badge {
      @extend %vertical-nav-item-badge;
    }

    // Nav group & Link
    .nav-link,
    .nav-group {
      overflow: hidden;

      > :first-child {
        @extend %vertical-nav-item;
        @extend %vertical-nav-item-interactive;
      }

      .nav-item-icon {
        @extend %vertical-nav-items-icon;
      }

      &.disabled {
        opacity: var(--v-disabled-opacity);
        pointer-events: none;
      }

      a {
        outline: none;
      }
    }

    // Vertical nav link
    .nav-link {
      @extend %nav-link;

      > .router-link-exact-active {
        @extend %nav-link-active;
      }

      > a {
        @include mixins.before-pseudo;

        &:not(.router-link-active, .router-link-exact-active) {
          @include vuetifyStates.states($active: false);
        }
      }
    }

    // Vertical nav group
    .nav-group {
      .nav-group,
      .nav-link {
        .nav-item-icon {
          @extend %vertical-nav-items-nested-icon;
        }
      }

      & .nav-group {
        .nav-link,
        .nav-group {
          .nav-item-icon {
            @extend %vertical-nav-items-icon-after-2nd-level;
          }
        }
      }

      .nav-group-arrow {
        flex-shrink: 0;
        transform-origin: center;
        transition: transform variables.$vertical-nav-nav-group-arrow-transition-duration variables.$vertical-nav-nav-group-arrow-transition-timing-function;
        will-change: transform;
      }

      &.open {
        > .nav-group-label .nav-group-arrow {
          transform: rotateZ(90deg);
        }
      }

      > :first-child {
        @include mixins.before-pseudo;
      }

      &:not(.active,.open) > :first-child {
        @include vuetifyStates.states($active: false);
      }

      &.active,
      &.open {
        > :first-child {
          @extend %vertical-nav-group-open-active;
        }
      }
    }
  }
}

// Transitions
.vertical-nav-section-title-enter-active,
.vertical-nav-section-title-leave-active {
  transition: opacity 0.1s ease-in-out, transform 0.1s ease-in-out;
}

.vertical-nav-section-title-enter-from,
.vertical-nav-section-title-leave-to {
  opacity: 0;
  transform: translateX(15px);

  @include layoutsMixins.rtl {
    transform: translateX(-15px);
  }
}

.transition-slide-x-enter-active,
.transition-slide-x-leave-active {
  transition: opacity 0.1s ease-in-out, transform 0.12s ease-in-out;
}

.transition-slide-x-enter-from,
.transition-slide-x-leave-to {
  opacity: 0;
  transform: translateX(-15px);

  @include layoutsMixins.rtl {
    transform: translateX(15px);
  }
}

.vertical-nav-app-title-enter-active,
.vertical-nav-app-title-leave-active {
  transition: opacity 0.1s ease-in-out, transform 0.12s ease-in-out;
}

.vertical-nav-app-title-enter-from,
.vertical-nav-app-title-leave-to {
  opacity: 0;
  transform: translateX(-15px);

  @include layoutsMixins.rtl {
    transform: translateX(15px);
  }
}
```

---

### 16. **@core/scss/template/_vertical-nav.scss** (Template Styles)

```scss
@use "@configured-variables" as variables;
@use "@core/scss/base/mixins";
@use "@layouts/styles/mixins" as layoutsMixins;

.layout-nav-type-vertical {
  .layout-vertical-nav {
    color: rgba(var(--v-theme-on-background), var(--v-high-emphasis-opacity));

    @include mixins.elevation(4);

    .nav-header {
      padding-inline-end: 0.125rem;

      .app-logo {
        .app-title {
          font-size: 22px;
        }
      }
    }

    .nav-items {
      padding-block: 0.25rem;
    }

    .nav-link,
    .nav-group {
      margin-block-end: -0.5rem;
      padding-block-end: 0.5rem;

      a {
        outline: none;
      }
    }

    .nav-section-title .placeholder-icon {
      margin-inline-start: 0.0625rem;
      transform: scaleX(1.6);

      @include layoutsMixins.rtl {
        margin-inline-start: 0.125rem;
      }
    }
  }

  &.layout-vertical-nav-collapsed {
    .layout-vertical-nav:not(.hovered) {
      .nav-header {
        .header-action {
          opacity: 0;
        }
      }
    }
  }
}
```

---

### 17. **@core/scss/template/index.scss** (Main SCSS Entry)

```scss
@use "sass:map";
@use "@core/scss/base";

// Layout
@use "vertical-nav";
@use "horizontal-nav";
@use "default-layout-w-vertical-nav";
@use "default-layout-w-horizontal-nav";

// Skins
@use "skins";

// Utilities
@use "utilities";

// Mixins
@use "mixins";
```

---

### 18. **@core/scss/template/_variables.scss** (Customizable Variables)

```scss
@forward "@core/scss/base/variables" with (
  $default-layout-with-vertical-nav-navbar-footer-roundness: 6px !default,
  $vertical-nav-navbar-style: "floating" !default,
  
  // Vertical nav
  $vertical-nav-background-color-rgb: var(--v-theme-surface) !default,
  $vertical-nav-horizontal-spacing: 0.75rem !default,
  $vertical-nav-section-title-mt: 1rem !default,
  $vertical-nav-navbar-elevation: 4 !default,
  $vertical-nav-horizontal-padding: 0.75rem !default,
  $layout-vertical-nav-collapsed-width: 70px !default,
  $vertical-nav-header-logo-translate-x-when-vertical-nav-mini: -1px !default,
  $vertical-nav-section-title-mb: 0.375rem !default,
  $vertical-nav-header-padding: 1.25rem 0.5rem !default,
  $vertical-nav-items-icon-size: 1.375rem !default,
  $vertical-nav-items-nested-icon-size: 0.75rem !default,
  $layout-vertical-nav-footer-height: 54px !default,
  $layout-vertical-nav-navbar-height: 54px !default,
  $layout-horizontal-nav-navbar-height: 54px !default,
);
```

---

## 🚀 LANGKAH-LANGKAH IMPLEMENTASI

### Step 1: Setup Dependencies

```bash
npm install vue-router pinia vue3-perfect-scrollbar @vueuse/core
# atau
yarn add vue-router pinia vue3-perfect-scrollbar @vueuse/core
```

Pastikan Anda juga sudah install Vuetify 3.x

---

### Step 2: Setup Project Structure

1. Buat semua folder dan file sesuai struktur di atas
2. Copy semua kode yang sudah disediakan ke file masing-masing
3. Pastikan import path sudah benar sesuai dengan struktur project Anda

---

### Step 3: Configure Layout Config

Buat file `@layouts/index.ts`:

```typescript
import { VIcon } from 'vuetify/components'

export const layoutConfig = {
  app: {
    logo: h('img', { src: '/logo.png', alt: 'Logo' }), // Ganti dengan logo Anda
    title: 'Your App Name',
    iconRenderer: VIcon,
    i18n: {
      enable: false, // Set true jika menggunakan i18n
    },
  },
  verticalNav: {
    defaultNavItemIconProps: {
      icon: 'tabler-circle',
      size: '10',
    },
  },
  icons: {
    chevronRight: { icon: 'tabler-chevron-right', size: '20' },
    chevronDown: { icon: 'tabler-chevron-down', size: '20' },
    close: { icon: 'tabler-x', size: '22' },
    verticalNavPinned: { icon: 'tabler-circle-dot', size: '20' },
    verticalNavUnPinned: { icon: 'tabler-circle', size: '20' },
    sectionTitlePlaceholder: { icon: 'tabler-minus', size: '10' },
  },
}

export * from './components'
export * from './types'
export * from './utils'
```

---

### Step 4: Configure Router with Layouts

Di file `router/index.ts`:

```typescript
import { createRouter, createWebHistory } from 'vue-router'
import { setupLayouts } from 'virtual:generated-layouts'
import routes from '~pages'

const router = createRouter({
  history: createWebHistory(),
  routes: setupLayouts(routes),
})

export default router
```

Install dependencies untuk auto layout:
```bash
npm install -D vite-plugin-pages vite-plugin-vue-layouts
```

Config di `vite.config.ts`:
```typescript
import Pages from 'vite-plugin-pages'
import Layouts from 'vite-plugin-vue-layouts'

export default {
  plugins: [
    Pages(),
    Layouts(),
  ],
}
```

---

### Step 5: Setup Pinia Stores

Di file `main.ts`:

```typescript
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import vuetify from './plugins/vuetify'

// Import main SCSS
import '@core/scss/template/index.scss'
import 'vue3-perfect-scrollbar/dist/vue3-perfect-scrollbar.css'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)
app.use(vuetify)

app.mount('#app')
```

---

### Step 6: Create Layout Config Store

File `@layouts/stores/config.ts`:

```typescript
import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export const useLayoutConfigStore = defineStore('layoutConfig', () => {
  const isVerticalNavCollapsed = ref(false)
  const isAppRTL = ref(false)
  const isNavbarBlurEnabled = ref(true)
  const appContentLayoutNav = ref('vertical') // 'vertical' | 'horizontal'

  const isLessThanOverlayNavBreakpoint = computed(() => {
    // Breakpoint untuk overlay nav (mobile)
    return window.innerWidth < 1280
  })

  const isVerticalNavMini = (isHovered?: Ref<boolean>) => {
    return computed(() => {
      if (isLessThanOverlayNavBreakpoint.value) return false
      if (!isVerticalNavCollapsed.value) return false
      if (isHovered && isHovered.value) return false
      return true
    })
  }

  const _layoutClasses = computed(() => {
    return [
      `layout-nav-type-${appContentLayoutNav.value}`,
      {
        'layout-vertical-nav-collapsed': isVerticalNavCollapsed.value,
        'layout-navbar-sticky': true,
        'layout-navbar-hidden': false,
        'layout-content-height-fixed': false,
      },
    ]
  })

  return {
    isVerticalNavCollapsed,
    isAppRTL,
    isNavbarBlurEnabled,
    appContentLayoutNav,
    isLessThanOverlayNavBreakpoint,
    isVerticalNavMini,
    _layoutClasses,
  }
})
```

---

### Step 7: Create Navigation Items

Buat file navigation untuk setiap modul seperti contoh `navigation/vertical/sales.ts` di atas.

Sesuaikan dengan menu yang Anda butuhkan.

---

### Step 8: Configure Vuetify with Tabler Icons

Install Tabler Icons:
```bash
npm install @tabler/icons-vue
```

Di `plugins/vuetify.ts`:
```typescript
import { createVuetify } from 'vuetify'
import { aliases, mdi } from 'vuetify/iconsets/mdi'

export default createVuetify({
  icons: {
    defaultSet: 'mdi',
    aliases,
    sets: {
      mdi,
      // Jika menggunakan tabler icons
      // tabler: {
      //   component: (props: any) => h(Icon, props),
      // },
    },
  },
})
```

---

### Step 9: Create Pages

Buat halaman-halaman Anda di folder `pages/` atau `src/pages/`:

```
pages/
├── index.vue (home)
├── sales/
│   ├── dashboard/
│   │   └── index.vue
│   ├── orders/
│   │   └── index.vue
│   └── customers/
│       └── index.vue
└── ...
```

Setiap file `.vue` di folder `pages/` akan otomatis menjadi route.

---

### Step 10: Setup Environment Variables

Buat file `.env`:

```env
VITE_APPS_CLIENT_NAME=Your App Name
```

---

### Step 11: Test & Debug

1. Jalankan development server:
```bash
npm run dev
```

2. Test fitur-fitur:
   - ✅ Collapse/expand sidebar
   - ✅ Mobile overlay
   - ✅ Module switching
   - ✅ Navigation active states
   - ✅ Group expand/collapse
   - ✅ Smooth animations
   - ✅ Hover effects
   - ✅ Scroll shadow

---

## 🎨 CUSTOMIZATION

### Mengubah Warna Sidebar

Di file `@core/scss/template/_variables.scss`:

```scss
$vertical-nav-background-color-rgb: var(--v-theme-surface) !default,
```

Atau override di Vuetify theme:
```typescript
const vuetify = createVuetify({
  theme: {
    themes: {
      light: {
        colors: {
          surface: '#ffffff',
          primary: '#7367F0',
        },
      },
    },
  },
})
```

### Mengubah Width Sidebar

```scss
$layout-vertical-nav-width: 260px !default,
$layout-vertical-nav-collapsed-width: 70px !default,
```

### Mengubah Animations

Di `@core/scss/base/_vertical-nav.scss`, ubah transition properties:

```scss
.nav-group-arrow {
  transition: transform 0.2s ease-in-out; // Ubah duration/timing
}
```

---

## 🔧 TROUBLESHOOTING

### Issue: Icons tidak muncul
**Solution**: Pastikan sudah install dan configure icon set (Tabler Icons/MDI)

### Issue: Perfect Scrollbar tidak bekerja
**Solution**: Import CSS perfect scrollbar di main.ts:
```typescript
import 'vue3-perfect-scrollbar/dist/vue3-perfect-scrollbar.css'
```

### Issue: Sidebar tidak collapse
**Solution**: Cek store config, pastikan `isVerticalNavCollapsed` reactive

### Issue: Hover state tidak bekerja
**Solution**: Pastikan `useElementHover` dari `@vueuse/core` sudah di-import

### Issue: Route tidak active
**Solution**: Cek function `isNavLinkActive` di utils, pastikan route matching logic benar

### Issue: Mobile overlay tidak muncul
**Solution**: Cek breakpoint di config store, pastikan responsive logic sudah benar

---

## 📚 BEST PRACTICES

1. **Modular Navigation**: Pisahkan navigation items berdasarkan modul untuk maintainability
2. **Type Safety**: Gunakan TypeScript interfaces untuk semua navigation items
3. **Permission System**: Integrate dengan CASL atau sistem permission Anda
4. **Performance**: Gunakan lazy loading untuk sub-components yang berat
5. **Accessibility**: Tambahkan proper ARIA labels dan keyboard navigation
6. **Testing**: Test semua states (collapsed, expanded, hovered, mobile)
7. **Documentation**: Document custom configurations dan overrides

---

## ✅ CHECKLIST IMPLEMENTASI

- [ ] Install semua dependencies
- [ ] Setup folder structure
- [ ] Copy semua kode component
- [ ] Configure router dengan layouts
- [ ] Setup Pinia stores
- [ ] Create navigation items untuk semua modul
- [ ] Configure Vuetify dan icons
- [ ] Import SCSS di main.ts
- [ ] Test di desktop (collapse/expand)
- [ ] Test di mobile (overlay)
- [ ] Test module switching
- [ ] Test navigation active states
- [ ] Test group expand/collapse
- [ ] Test permission system
- [ ] Customize theme/colors
- [ ] Add proper error handling
- [ ] Add loading states
- [ ] Optimize performance
- [ ] Document custom changes

---

## 🎯 HASIL AKHIR

Setelah implementasi selesai, Anda akan memiliki sidebar yang **100% identik** dengan sidebar dashboard pada proyek referensi dengan fitur:

✅ Fixed sidebar dengan collapse/expand (desktop)
✅ Overlay sidebar dengan backdrop (mobile)
✅ Module tabs untuk switch antar modul
✅ Multi-level nested navigation groups
✅ Active state indication
✅ Badge support
✅ Smooth animations & transitions
✅ Perfect scrollbar
✅ Hover effects
✅ Permission-based rendering
✅ Responsive design
✅ RTL support ready

**TANPA** outlet selector.

---

## 📞 SUPPORT

Jika ada pertanyaan atau masalah selama implementasi, silakan tanyakan dengan detail:
- Error message yang muncul
- Browser dan device yang digunakan
- Screenshot jika memungkinkan
- Kode yang sudah Anda coba

Semoga prompt ini membantu Anda mengimplementasikan sidebar dengan sempurna! 🚀
