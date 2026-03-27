const express = require('express');
const app = express();
const PORT = 3001;
app.use(express.json());

let taskList = [
    {
        "id": 1,
        "title": "Testing",
        "description": "Testing description...",
        "status": "pending"
    },
    {
        "id": 2,
        "title": "Testing 1",
        "description": "Testing 1 description...",
        "status": "pending"
    },
    {
        "id": 3,
        "title": "Testing 2",
        "description": "Testing 2 description...",
        "status": "pending"
    }
]


app.get('/tasks',(req,res) => {
    res.send(taskList).status(200);
});

app.post('/tasks',(request,res) => {
    console.log(request);
    const req = request.body;
    console.log(req, "req")
    if(!req.title) {
        res.send({ "Error": "Title is missing." }).status(400);
    }
    taskList = [
        ...taskList,
        {
            id: taskList.length + 1,
            title: req.title,
            description: req.description ?? "",
            status: req.status ?? 'pending'
        }
    ]
    res.send(taskList).status(201);
});

app.patch('/tasks/:id',(req,res) => {
    const taskId = req.params.id;
    if(!taskId) {
        res.send({ "Error": "id is missing." }).status(400);
    }

    console.log(taskId,typeof taskId, "taskId")
    let task = taskList.map(t => t.id == taskId)
    console.log(task)

    if(task.length > 0) {
        task[0].status = 'done'
        taskList = task;
        res.send({ "Message": " task is updated","Updated TaskList": taskList }).status(200)
    }
    else {
        res.send({ "Error": "Task does not exist" }).status(404);
    }
});

app.delete('/tasks/:id',(req,res) => {
    const taskId = req.query.id;
    if(!req.query.id) {
        res.send({ "Error": "id is missing." }).status(400);
    }

    let task = taskList.find(t => t.id === taskId)

    if(task.length > 0) {
        taskList = taskList.filter(task => task.id !== taskId)
        res.send({ "Message": " task is deleted","Updated TaskList": taskList }).status(200)
    }
    else {
        res.send({ "Error": "Task does not exist" }).status(404);
    }
});

app.listen(PORT,() => {
    console.log(`Server is listening at http://localhost:${PORT}`);
});