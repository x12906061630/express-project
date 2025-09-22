
const express = require('express');
const bcrypt = require('bcrypt');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;
const saltRounds = 10;

// 中间件
app.use(bodyParser.json());

// 模拟数据库
const users = [];

// 注册接口
app.post('/register', async (req, res) => {
    try {
        const { username, password } = req.body;
        
        // 验证输入
        if (!username || !password) {
            return res.status(400).json({ error: '用户名和密码不能为空' });
        }

        // 检查用户是否已存在
        if (users.some(user => user.username === username)) {
            return res.status(409).json({ error: '用户名已存在' });
        }

        // 密码加密
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        // 存储用户
        users.push({
            username,
            password: hashedPassword
        });

        res.status(201).json({ message: '注册成功' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: '服务器错误' });
    }
});

// 启动服务器
app.listen(PORT, () => {
    console.log(`服务器运行在 http://localhost:${PORT}`);
});
