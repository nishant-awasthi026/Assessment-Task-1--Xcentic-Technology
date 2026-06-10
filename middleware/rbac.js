const VALID_ROLES = ['admin', 'user'];

// All RBAC logic lives here — controllers contain zero role checks.
// User accessing another user's task → 404 to avoid info leak.
function rbacMiddleware(req, res, next) {
    if (!VALID_ROLES.includes(req.user.role)) {
        return res.status(403).json({ success: false, error: 'Forbidden. Unrecognised role.' });
    }

    if (req.user.role === 'admin') {
        req.listFilter  = { sql: '1=1', params: [] };
        req.ownerFilter = { sql: '', params: [] };
    } else {
        req.listFilter  = { sql: 'owner_id = ?', params: [req.user.id] };
        req.ownerFilter = { sql: 'AND owner_id = ?', params: [req.user.id] };
    }

    next();
}

module.exports = rbacMiddleware;
