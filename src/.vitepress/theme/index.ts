// .vitepress/theme/index.js
import { useData, useRoute } from 'vitepress'
import type { EnhanceAppContext } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import { h, type Plugin } from 'vue'

import {
  NolebaseEnhancedReadabilitiesMenu,
  NolebaseEnhancedReadabilitiesPlugin,
  NolebaseEnhancedReadabilitiesScreenMenu,
} from '@nolebase/vitepress-plugin-enhanced-readabilities/client'
import {
  InjectionKey,
  NolebaseGitChangelogPlugin,
  Options,
} from '@nolebase/vitepress-plugin-git-changelog/client'
import { NolebaseHighlightTargetedHeading } from '@nolebase/vitepress-plugin-highlight-targeted-heading/client'
import { NolebaseInlineLinkPreviewPlugin } from '@nolebase/vitepress-plugin-inline-link-preview/client'
import { NolebasePagePropertiesPlugin } from '@nolebase/vitepress-plugin-page-properties'

import '@nolebase/vitepress-plugin-enhanced-mark/client/style.css'
import '@nolebase/vitepress-plugin-enhanced-readabilities/client/style.css'
import '@nolebase/vitepress-plugin-git-changelog/client/style.css'
import '@nolebase/vitepress-plugin-inline-link-preview/client/style.css'
import '@nolebase/vitepress-plugin-page-properties/client/style.css'
import 'vitepress-markdown-timeline/dist/theme/index.css'

import './custom.css'
import './mermaidLightbox'
import PallasFooter from './PallasFooter.vue'
import DocSteps from '../components/DocSteps.vue'
import DocTabs from '../components/DocTabs.vue'
import NCard from '../components/NCard.vue'
import ChatPanel from '../components/ChatPanel.vue'
import ChatMessage from '../components/ChatMessage.vue'

export default {
  extends: DefaultTheme,
  Layout: () => {
    return h(DefaultTheme.Layout, null, {
      'home-hero-before': () => h('div'),
      'nav-bar-content-after': () => h(NolebaseEnhancedReadabilitiesMenu),
      'nav-screen-content-after': () => h(NolebaseEnhancedReadabilitiesScreenMenu),
      'layout-top': () => [h(NolebaseHighlightTargetedHeading)],
      'layout-bottom': () => h(PallasFooter),
      'home-footer': () => h(PallasFooter),
    })
  },
  enhanceApp(ctx: EnhanceAppContext) {
    const { app } = ctx

    app.component('NCard', NCard)
    app.component('DocSteps', DocSteps)
    app.component('DocTabs', DocTabs)
    app.component('ChatPanel', ChatPanel)
    app.component('ChatMessage', ChatMessage)

    app.use(NolebaseEnhancedReadabilitiesPlugin, {
      spotlight: {
        disableHelp: true,
        defaultToggle: true,
      },
    } as Options)
    if (import.meta.env.PROD) {
      app.use(NolebaseGitChangelogPlugin)
      app.provide(InjectionKey, {
        hideChangelogNoChangesText: true,
        commitsRelativeTime: true,
        displayAuthorsInsideCommitLine: true,
        hideContributorsHeader: true,
        hideChangelogHeader: true,
      })
    }
    app.use(NolebaseInlineLinkPreviewPlugin as Plugin)
    app.use(
      NolebasePagePropertiesPlugin<{
        progress: number
      }>() as Plugin,
      {
        properties: {
          'zh-CN': [
            {
              key: 'wordCount',
              type: 'dynamic',
              title: '字数',
              options: {
                type: 'wordsCount',
              },
            },
            {
              key: 'readingTime',
              type: 'dynamic',
              title: '阅读时间',
              options: {
                type: 'readingTime',
                dateFnsLocaleName: 'zhCN',
              },
            },
            {
              key: 'updatedAt',
              type: 'datetime',
              title: '更新时间',
              formatAsFrom: true,
              dateFnsLocaleName: 'zhCN',
            },
          ],
        },
      },
    )
  },
}