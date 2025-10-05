import { algorithms } from './algorithms/exporter-module';

import 'reset-css';
import './index.scss';

function App() {
    return {
        ...algorithms,
    };
}

const app = App();

const result = app.longestConsecutive();

console.log(result);
