// This component will have a Todo list as a prop
// then we will map it into several TodoCards

import type { TodosContainerProps } from './TodoApp'
import TodoCard from './TodoCard'

export default function TodosContainer({todosList, handleTodoCheck, handleTodoDelete, handleEditTodo}: TodosContainerProps) {
    return (
        <div>
            {todosList.length > 0 || "Todo List is empty"}
            {todosList.map((todo) => (
                <TodoCard
                    key={todo.id}
                    {...todo}
                    handleTodoCheck={handleTodoCheck}
                    handleTodoDelete={handleTodoDelete}
                    handleEditTodo={handleEditTodo}
                />
            ))}
        </div>
    )
}