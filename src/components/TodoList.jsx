import React from "react";

function TodoList(props) {
    return (
        <li className="list-item">
            {props.item} 
            {/* Name of the item */}
            <span className="list-item">
                <i className="icon-delete" onClick={e=>{
                    props.deleteItem(props.index)
                }}>&times;</i>
            </span>
        </li>
    )
}

export default TodoList;