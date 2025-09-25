// 
import Tasks from "../model/taskModel.js"

export const getAlltasks = async (req, res) => {
    try {
        // 🟢 Magaca variable-ka waxaa loo beddelay allTasks si uu uga duwanaado model-ka Tasks
        const allTasks = await Tasks.find()
        res.status(200).json(allTasks)
        
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

export const createTask = async (req, res) => {
    try {
        const { title, iscompleted } = req.body
        const task = new Tasks({
            title,
            iscompleted
        })
        await task.save()
        res.status(201).json({ message: "task created succesfully" })
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

export const updateTask = async (req, res) => {
    try {
        const id = req.params.id
        const { title, iscompleted } = req.body
        const task = await Tasks.findById(id)
        if (!task) {
            return res.status(404).json({ message: "task not found" })
        }
        task.title = title
        task.iscompleted = iscompleted

        await task.save()
        res.status(200).json({ message: "tasks updated successfully" })
        
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

export const deleteTask = async (req, res) => {
    try {
        const task = await Tasks.findByIdAndDelete(req.params.id)
        if (!task) {
            return res.status(400).json({ message: "task not deleted" })
        }
        res.status(200).json({ message: "task deleted successfully" })
        
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}
