/**
 * SITE CONFIGURATION
 * Edit this file to update Ad Slots, Conversion IDs, and other global settings.
 */

window.CONFIG = {
    // ---------------------------------------------------------
    // GOOGLE ADS & CONVERSION
    // ---------------------------------------------------------
    AD_CONVERSION_ID: 'AW-17911273559',
    
    CONVERSION_LABELS: {
        PRIMARY: 'AW-17911273559/nWDdCKn4t50cENew4dxC',
        SECONDARY: 'AW-17911273559/X6xPCOfrt50cENew4dxC'
    },

    // ---------------------------------------------------------
    // AD MANAGER SLOTS
    // ---------------------------------------------------------
    SLOTS: {
        // Index / Home Page Slots
        INDEX: {
            INTERSTITIAL: '/269265836/time-travel.today_inter_11'
        },

        // Details / Game Page Slots
        DETAILS: {
            INTERSTITIAL: '/269265836/time-travel.today_display_inter_001',
            STICKY_LEFT:  '/269265836/time-travel.today_display_004',
            STICKY_RIGHT: '/269265836/time-travel.today_display_005',
            DISPLAY_1:    '/269265836/time-travel.today_display_001',
            DISPLAY_3:    '/269265836/time-travel.today_display_003',
            ANCHOR:       '/269265836/time-travel.today_anchor_001',
            REWARDED:     '/269265836/time-travel.today_reward_001'
        }
    },

    // ---------------------------------------------------------
    // ANALYTICS & OTHER KEYS
    // ---------------------------------------------------------
    ANALYTICS: {
        D_KEY: '91497be7869274a7',
        ENDPOINT: 'https://new-analytics.picasogames.com/api/adimpression'
    }
};
