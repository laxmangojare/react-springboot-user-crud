import React, { useState } from "react";
import UserList from "./Component/UserList";
import UserForm from "./Component/UserForm";
import './App.css';

const App = () => {

  const [editingUser, setEditingUser] = useState(null); //initial state
  const [refresh, setRefresh] = useState(false);

  const handleEdit = (user) => {
    setEditingUser(user);
  };
 
  const handleSave = () => {
    setEditingUser(null);
    setRefresh(!refresh);  // Trigger re-render
  };

  return (
     <div className="App">
      <header className="App-header">
      <UserList onEdit={handleEdit} onDelete={handleSave} />
      <UserForm user={editingUser} onSave={handleSave} />
      </header>
    </div>
  );
};

export default App;