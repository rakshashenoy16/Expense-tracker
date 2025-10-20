const path = require('path');

module.exports = {
    entry: './src/index.js', // Your entry file (adjust the path if needed)
    output: {
        path: path.resolve(__dirname, 'dist'),
        filename: 'bundle.js',
    },
    mode: 'development', // Change to 'production' for production builds
};
