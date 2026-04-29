import { Component } from 'react';

class SignUp extends Component {
    constructor(props) {
      super(props)
    
      this.state = {
         name: '',
         email: '',
         password: '',
      }
    }

    validation = () => {
        const {name, email, password} = this.state;

        const trueName = /^[A-Z][a-z]{1,20}\s[A-Z][a-z]{1,20}$/;
        const trueEmail = /^.{1,20}\@.{1,10}\..{1,5}$/;
        const truePassword = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

        return {
        isNameValid: trueName.test(name),
        isEmailValid: trueEmail.test(email),
        isPasswordValid: truePassword.test(password),
        };
    };

    handlerSubmit = (e) => {
        e.preventDefault();

        const {isNameValid, isEmailValid, isPasswordValid} = this.validation();

        if (isNameValid && isEmailValid && isPasswordValid) {
            console.log('Форма Відправлена!')
            this.setState({
                name: '',
                email: '',
                password: '',
            })
        }
        else {console.log('Форма Невалідна!')}
    };
    
    render() {
        const {name, email, password} = this.state;
        const {isNameValid, isEmailValid, isPasswordValid} = this.validation();

        return (
            <div>
                <form onSubmit={this.handlerSubmit}>
                    <p>Create Your Account</p>
                    <label>
                        FULL NAME <input type="text" placeholder='Ivan Makeev' onChange={e => this.setState({name: e.target.value})} value={name} style={{backgroundColor: name.length < 1 ? 'white' : isNameValid ? 'green' : 'red', color: isNameValid ? 'black' : 'white', }}/>
                    </label>
                    <label>
                        EMAIL ADRESS <input type="email" placeholder='makey@gmail.com' onChange={e => this.setState({email: e.target.value})} value={email} style={{backgroundColor: email.length < 1 ? 'white' : isEmailValid ? 'green' : 'red', color: isEmailValid ? 'black' : 'white'}}/>
                    </label>
                    <label>
                        PASSWORD <input type="password" placeholder='Password' onChange={e => this.setState({password: e.target.value})} value={password} style={{backgroundColor: password.length < 1 ? 'white' : isPasswordValid ? 'green' : 'red', color: isPasswordValid ? 'black' : 'white'}}/>
                    </label>
                    <label>
                        <input type="checkbox" /> I Agree All Statements In Terms Of Service
                    </label>
                    <button type='submit'>Sign Up</button>
                </form>
            </div>
        );
    }
}

export default SignUp;
