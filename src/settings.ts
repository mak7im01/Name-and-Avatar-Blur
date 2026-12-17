import { defineAddonSettings, SettingType } from '@pulsesync/addon-sdk'

export const settings = defineAddonSettings([
    {
        title: 'Настройки блюра',
        items: {
            blurAll: {
                type: SettingType.BOOLEAN,
                name: 'Блюр',
                description: 'Включить или выключить размытие ника и аватара',
                default: true,
            },
        },
    },
])
