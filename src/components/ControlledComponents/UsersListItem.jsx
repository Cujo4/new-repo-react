import { Component } from 'react';

class UsersListItem extends Component { 

    render() {
        const {firstName, lastName, age, imgSrc} = this.props.user;

        return (
            <>
                <div>Name - {firstName} {lastName}</div>
                <div>Age - {age}</div>
                <div><img src={imgSrc} alt={`${firstName} ${lastName}`} /></div>
            </>
        );
    }
}

export default UsersListItem;
