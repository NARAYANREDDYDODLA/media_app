import { useDispatch, useSelector } from "react-redux";
import React, { useEffect, useState } from "react";
import { fetchUsers } from "../store";
import { addUser } from "../store";
import Button from "./Button";
import Skeleton from "./skeleton";
import UsersListItem from "./UsersListItem";

function UsersList() {

    const [isLoadingUsers, setIsLoadingUsers] = useState(false);
    const [loadingUsersError, setIsLoadingUsersError] = useState(null);
    const [isCreatingUser, setIsCreatingUser] = useState(false);
    const [creatingUserError, setCreatingUserError] = useState(null);


    const dispatch = useDispatch();
    const { data } = useSelector((state) => {
        return state.users;
    })

    useEffect(() => {
        setIsLoadingUsers(true);
        dispatch(fetchUsers())
            .unwrap()
            .catch((err) => setIsLoadingUsersError(err))
            .finally(() => setIsLoadingUsers(false))
            ;
    }, [dispatch])

    const handleUserAdd = () => {
        dispatch(addUser())
            .unwrap()
            .catch(err => setCreatingUserError(err))
            .finally(() => setIsCreatingUser(false))
    }
    let content;
    if (isLoadingUsers) {
        content = <Skeleton times={6} className="h-10 w-full" />
    } else if (loadingUsersError) {
        content = <div>
            Error fetching data.......
        </div>

    }
    else {
        content = data.map((user) => {
            return <UsersListItem key={user.id} user={user} />
            //     return <div key={user.id} className="mb-2 border rounded">
            //      < div className="flex p-2 justify-between items-center cursor-pointer">
            //             {user.name}</div>
            //     </div>
            // })
        })

        return <div>
            <div className="flex flex-row justify-between items-center m-3">
                <h1 className="m-2 text-xl">Users</h1>

                <button loading={isCreatingUser} onClick={handleUserAdd}>
                    + Add User
                </button>

                {creatingUserError && 'Error Creating user...'}
            </div>
            {content}</div>
    }

    export default UsersList;