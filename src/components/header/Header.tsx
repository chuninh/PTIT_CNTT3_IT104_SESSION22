
import "./headers.scss";

export default function Header() {
  return (
    <div className="todo-container">
      <h1 className="title">Todo List</h1>
      <p className="subtitle">Get things done, one item at a time.</p>

      <ul className="todo-list">
        <li className="todo-item done">
          <span>Code a todo list</span>
          <div className="actions">
            <input type="checkbox" checked readOnly />
            <button>🗑</button>
          </div>
        </li>
        <li className="todo-item">
          <span>Learn React Typescript</span>
          <div className="actions">
            <input type="checkbox" readOnly />
            <button>🗑</button>
          </div>
        </li>
      </ul>

      <div className="toggle-move">
        <label>
          Move done items at the end?
          <input type="checkbox" />
        </label>
      </div>

      <div className="add-todo">
        <input type="text" placeholder="Hackathon React Typescript" />
        <button>ADD ITEM</button>
      </div>
    </div>
  );
}
