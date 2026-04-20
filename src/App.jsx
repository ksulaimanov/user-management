import React, { useRef, useState } from 'react';
import AddUser from './components/AddUser';
import UserList from './components/UserList';
import ErrorModal from './components/ui/ErrorModal';

function App() {
    const [usersList, setUsersList] = useState([]);
    const [deletingUser, setDeletingUser] = useState(null);
    const nextUserId = useRef(1);

    const addUserHandler = (uName, uAge) => {
        setUsersList((prevUsersList) => {
            const newUser = {
                name: uName,
                age: uAge,
                id: `user-${nextUserId.current}`,
            };
            nextUserId.current += 1;
            return [...prevUsersList, newUser];
        });
    };

    const deleteClickHandler = (userId) => {
        const selectedUser = usersList.find((user) => user.id === userId);
        if (selectedUser) {
            setDeletingUser(selectedUser);
        }
    };

    const confirmDeleteHandler = () => {
        if (!deletingUser) {
            return;
        }

        setUsersList((prevUsersList) => {
            return prevUsersList.filter((user) => user.id !== deletingUser.id);
        });
        setDeletingUser(null);
    };

    const cancelDeleteHandler = () => {
        setDeletingUser(null);
    };

    return (
        <div>
            <AddUser onAddUser={addUserHandler} />

            {usersList.length > 0 && (
                <UserList users={usersList} onDeleteClick={deleteClickHandler} />
            )}

            {deletingUser && (
                <ErrorModal
                    title="Удаление пользователя!"
                    message={`Вы действительно хотите удалить ${deletingUser.name}?`}
                    onConfirm={confirmDeleteHandler}
                    confirmText="Удалить"
                    onCancel={cancelDeleteHandler}
                    cancelText="Отмена"
                />
            )}
        </div>
    );
}

export default App;