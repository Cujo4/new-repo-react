import { Component } from 'react';
import UsersListItem from './UsersListItem';

class UsersList extends Component {
    
    render() {
        const {users} = this.props;
        
        return (
            <>
            {users.map(u => (
                    <UsersListItem key={u.id} user={u}/>
                )
            )}
            </>
        );
        
    }
}

export default UsersList;   
