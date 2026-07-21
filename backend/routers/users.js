let express = require('express');
let router = express.Router();

let { users } = require('../data/usersData');

router.get('/', (req, res) => {
    users = users.map((u) => {
        let {id, name, email, phone, role, status, } = u;
        return {id, name, email, phone, role, status, };
    });
    res.json(users);
});

router.get('/:id', (req, res) => {
    let { id } = req.params;
    let user = users.find(u => u.id == id);
    res.json(user);
})

module.exports = router;