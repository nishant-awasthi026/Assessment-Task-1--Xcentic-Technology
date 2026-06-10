const db = require('../config/db');

async function getAllTasks(req, res) {
    try {
        const { sql, params } = req.listFilter;
        const [tasks] = await db.query(
            `SELECT t.id, t.title, t.description, t.status, t.created_at, t.updated_at,
                    u.name AS owner_name, u.email AS owner_email
             FROM tasks t
             JOIN users u ON t.owner_id = u.id
             WHERE ${sql}
             ORDER BY t.created_at DESC`,
            params
        );
        return res.status(200).json({ success: true, data: tasks });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ success: false, error: 'Internal server error.' });
    }
}

async function getTaskById(req, res) {
    try {
        const { sql, params } = req.ownerFilter;
        const [rows] = await db.query(
            `SELECT t.*, u.name AS owner_name, u.email AS owner_email
             FROM tasks t
             JOIN users u ON t.owner_id = u.id
             WHERE t.id = ? ${sql}`,
            [req.params.id, ...params]
        );
        if (rows.length === 0)
            return res.status(404).json({ success: false, error: 'Task not found.' });

        return res.status(200).json({ success: true, data: rows[0] });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ success: false, error: 'Internal server error.' });
    }
}

async function createTask(req, res) {
    try {
        const { title, description, status } = req.body;

        if (!title)
            return res.status(400).json({ success: false, error: 'Title is required.' });

        const validStatuses = ['pending', 'in_progress', 'done'];
        const taskStatus = validStatuses.includes(status) ? status : 'pending';

        const [result] = await db.query(
            'INSERT INTO tasks (title, description, status, owner_id) VALUES (?, ?, ?, ?)',
            [title, description || null, taskStatus, req.user.id]
        );
        return res.status(201).json({ success: true, data: { message: 'Task created successfully.', taskId: result.insertId } });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ success: false, error: 'Internal server error.' });
    }
}

async function updateTask(req, res) {
    try {
        const { sql, params } = req.ownerFilter;
        const { title, description, status } = req.body;

        const [existing] = await db.query(
            `SELECT * FROM tasks WHERE id = ? ${sql}`,
            [req.params.id, ...params]
        );
        if (existing.length === 0)
            return res.status(404).json({ success: false, error: 'Task not found.' });

        const validStatuses = ['pending', 'in_progress', 'done'];
        const t = existing[0];
        await db.query(
            'UPDATE tasks SET title = ?, description = ?, status = ? WHERE id = ?',
            [
                title || t.title,
                description !== undefined ? description : t.description,
                validStatuses.includes(status) ? status : t.status,
                req.params.id
            ]
        );
        return res.status(200).json({ success: true, data: { message: 'Task updated successfully.' } });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ success: false, error: 'Internal server error.' });
    }
}

async function deleteTask(req, res) {
    try {
        const { sql, params } = req.ownerFilter;
        const [result] = await db.query(
            `DELETE FROM tasks WHERE id = ? ${sql}`,
            [req.params.id, ...params]
        );
        if (result.affectedRows === 0)
            return res.status(404).json({ success: false, error: 'Task not found.' });

        return res.status(200).json({ success: true, data: { message: 'Task deleted successfully.' } });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ success: false, error: 'Internal server error.' });
    }
}

module.exports = { getAllTasks, getTaskById, createTask, updateTask, deleteTask };
