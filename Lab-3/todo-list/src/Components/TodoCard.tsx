// This component will contain 
// 1. a body for the title of the todo message
// 2. a button for deleting this todo entry
// 3. a button to edit this todo entry
// 4. a checkbox to mark the todo as complete

import type { TodoCardFunctions } from './TodoApp'

export default function TodoCard({id, checked, title, handleTodoCheck, handleTodoDelete, handleEditTodo}: TodoCardFunctions) {
    return (
        <div>
            <input
                type="checkbox"
                name="checked"
                id="checked"
                checked={checked}
                onChange={(e) => handleTodoCheck(e, id)}
            />
            <span>{title}</span>
            <button onClick={() => handleTodoDelete(id)}>Delete</button>
            <button onClick={() => handleEditTodo(id)}>Edit</button>
        </div>
    )
}