import { GoTrashcan } from 'react-icons/go'
import Button from './Button';
import { removeUser } from '../store';
import { useThunk } from '../hooks/use-thunk'
import ExpandablePanel from './ExpandablePanel';

function UsersListItem({ user }) {
    const [doRemoveUser, isLoading, error] = useThunk(removeUser);
    const handleClick = () => {
        doRemoveUser(user);
    }
    const header = <>

        <button loading={isLoading} onClick={handleClick} >

            <GoTrashcan></GoTrashcan>
        </button>
        {error && <div>Error deleting user. </div>}
        {user.name}

    </>
    return (
        <ExpandablePanel header={header} >


        </ExpandablePanel>
    );

}

export default UsersListItem