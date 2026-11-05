import { useState, type ChangeEvent, type SubmitEvent } from 'react';
import FormComponent from './FormComponent';
import TodosContainer from './TodosContainer';

export interface TodoCardProps {
    id: string;
    title: string;
    checked: boolean;
}

export interface TodosContainerProps {
    todosList: TodoCardProps[];
    handleTodoCheck: (e: ChangeEvent<HTMLInputElement>, id: string) => void;
    handleTodoDelete: (id: string) => void;
    handleEditTodo: (id: string) => void;
}

export interface FormComponentProps extends TodoCardProps {
    handleFormOnChange: (e: ChangeEvent<HTMLInputElement>) => void;
    handleOnSubmit: (e: SubmitEvent<HTMLFormElement>) => void;
}

export interface TodoCardFunctions extends TodoCardProps {
    handleTodoCheck: (e: ChangeEvent<HTMLInputElement>, id: string) => void;
    handleTodoDelete: (id: string) => void;
    handleEditTodo: (id: string) => void;
}


export default function TodoApp() {
    // States
    // A state to store the input change
    // once the submit button is clicked, the state will be stored
    // as a todo entry in other state that will save a list of entries

    const [todo, setTodo] = useState<TodoCardProps>({
        id:"",
        title:"",
        checked:false
    })

    // Second state to store all the todo entries
    const [todosList, setTodosList] = useState<TodoCardProps[]>([])

    // Handlers

    // 1. Handle the form input change that will aloow typing in the input
    const handleFormOnChange = (e: ChangeEvent<HTMLInputElement>) => {
        setTodo((prevTodo) => ({ ...prevTodo, [e.target.name]: e.target.value }))
    }

    // 2. Handle the onSubmit event that will add the todo entry to the list of todos
    const handleOnSubmit = (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault(); // prevent default refresh action from form submit button

        if(todo.id === "") {
            setTodosList((prevList) => [...prevList,
                {
                    id: crypto.randomUUID(),
                    title: todo.title,
                    checked: false,
                }
            ])
        }
        else {
            setTodosList((prevList) =>
                prevList.map((entry) =>
                    entry.id === todo.id ? { ...entry, title: todo.title } : { ...entry }
                )
            )
        }

        setTodo({
            id: "",
            title: "",
            checked: false
        })
    }

    // 3. Handle the checkbox toggle in the Todo Card
    const handleTodoCheck = (e: ChangeEvent<HTMLInputElement>, id: string) => {
        const isChecked = e.target.checked

        setTodosList((prevList) =>
            prevList.map((entry) =>
                entry.id === id
                    ? { ...entry, checked: isChecked }
                    : entry
            )
        )
    }

    // 4. Delete
    const handleTodoDelete = (id: string) => {
        setTodosList((prevList) => prevList.filter((entry) => entry.id !== id))
    }

    // 5. Handle edtiing a todo entry
    const handleEditTodo = (id: string) => {
        const todoEntry = todosList.find((entry) => entry.id === id) || {
            title: "",
            id: "",
            checked: false
        }
        setTodo({ ...todoEntry })
    }

    // Main return
    return (
        <div>
            <h1>Todo List App</h1>
            <FormComponent {...todo} handleFormOnChange={handleFormOnChange} handleOnSubmit={handleOnSubmit} />
            <TodosContainer todosList={todosList} handleTodoCheck={handleTodoCheck} handleTodoDelete={handleTodoDelete} handleEditTodo={handleEditTodo} />
        </div>
    )
}