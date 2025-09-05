const React from 'react';
import ReactDOM from 'react-dom';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup';
import './assets/css/style.css';
import './assets/css/theme.css';

const App = () => {
    return (
        <Router>
            <Switch>
                <Route path="/signup" component={Signup} />
                <Route path="/" component={Login} />
            </Switch>
        </Router>
    );
};

ReactDOM.render(<App />, document.getElementById('root'));