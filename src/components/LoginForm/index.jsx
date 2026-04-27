import { computeHeadingLevel } from '@testing-library/dom';
import { Component } from 'react';

class LoginForm extends Component {
    constructor(props) {
      super(props)
    
      this.state = {
        email: '',
        password: '',
    };
    };

    handleEmailChange = ({target: {value}}) => {
        this.setState({email: value})
    };
    
    handlePasswordChange = ({target: {value}}) => {
        this.setState({password: value});
    };

    handlerSubmit = (e) => {
        e.preventDefault();

        this.setState({email: '', password: ''});
    };

    render() {
        const {email, password} = this.state;

        return (
            <div>
                <h1>LoginForm</h1>
                <form onSubmit={this.handlerSubmit}>
                    <label><span>Email</span>
                        <input type='email' name='email' placeholder='your@mail' autoFocus value={email} onChange={this.handleEmailChange}/>
                    </label>
                    <label><span>Password</span>
                        <input type="password" name='password' placeholder='Your Password' autoFocus value={password} onChange={this.handlePasswordChange}/>
                    </label>
                    <button type='submit'>Login</button>
                    
                </form>
            </div>
        );
    };
};

export default LoginForm;
