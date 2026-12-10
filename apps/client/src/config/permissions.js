export const PERMISSIONS = {
    ADMIN:      ['passport:update', 'passport:changeStatus'],
    TECHNICIAN: ['event:create'],
    RECYCLER:   ['event:create'],
    AUDITOR:    ['screen:print'],
    CONSUMER:   [],
}

export const can = (role, action) => PERMISSIONS[role]?.includes(action) ?? false