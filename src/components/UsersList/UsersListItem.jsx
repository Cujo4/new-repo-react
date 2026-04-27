function UsersListItem (props) {
    const {isLight, selectUser, user: {id, firstName, lastName, isSelected}} = props;

    const inlineStyle = {
         backgroundColor: isSelected ? isLight ? 'yellow' : 'violet' : 'transparent'
    }

    return (
        <li style={inlineStyle} onClick={() => selectUser(id)}>
                {firstName} {lastName}
        </li>
    );
}

export default UsersListItem;