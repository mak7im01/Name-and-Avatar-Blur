import { defineAddon } from '@pulsesync/addon-sdk'

import addonConfig from '../addon.config.mjs'
import { settings } from './settings'

export default defineAddon({
    id: addonConfig.id,
    name: addonConfig.name,
    settings,

    start(api) {
        let destroyed = false
        let s = settings.store

        function applyBlur(): void {
            const nameEl   = document.querySelector<HTMLElement>('.UserProfile_userName__PTRuJ')
            const avatarEl = document.querySelector<HTMLElement>('.UserID-Avatar-Image')

            if (nameEl) {
                if (s.blurAll) {
                    nameEl.style.setProperty('filter', 'blur(7px)', 'important')
                } else {
                    nameEl.style.removeProperty('filter')
                }
            }

            if (avatarEl) {
                if (s.blurAll) {
                    avatarEl.style.setProperty('filter', 'blur(7px)', 'important')
                    avatarEl.style.setProperty('clip-path', 'circle(50%)', 'important')
                } else {
                    avatarEl.style.removeProperty('filter')
                    avatarEl.style.removeProperty('clip-path')
                }
            }
        }

        // MutationObserver — следим за появлением целевых элементов в DOM
        const observer = new MutationObserver(() => {
            if (destroyed) return
            applyBlur()
        })

        observer.observe(document.body, { childList: true, subtree: true })

        // Подписка на изменение настроек
        const unsubSettings = api.settings?.onChange(() => {
            if (destroyed) return
            s = settings.store
            applyBlur()
        })

        // Первичное применение
        applyBlur()

        return () => {
            destroyed = true
            observer.disconnect()
            unsubSettings?.()

            // Снимаем блюр при выгрузке аддона
            const nameEl   = document.querySelector<HTMLElement>('.UserProfile_userName__PTRuJ')
            const avatarEl = document.querySelector<HTMLElement>('.UserID-Avatar-Image')
            nameEl?.style.removeProperty('filter')
            avatarEl?.style.removeProperty('filter')
            avatarEl?.style.removeProperty('clip-path')
        }
    },
})
