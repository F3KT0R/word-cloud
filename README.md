# Word Cloud App

This project is a React application that creates a word cloud based on topics from a JSON file. The word cloud visually represents the popularity of topics, with varying sizes and colors based on sentiment scores.

## Features

- Displays topics from `topics.json` in a word cloud format.
- Topics are sized according to their popularity.
- Color coding based on sentiment scores:
  - Green for scores > 60
  - Red for scores < 40
  - Grey for scores between 40 and 60
- Clickable topics that show detailed metadata including total volume and sentiment breakdown.

## Technologies Used

- React
- TypeScript
- CSS Modules
- Jest for testing

## Getting Started

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd word-cloud-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the application:
   ```bash
   npm start
   ```

4. Open your browser and navigate to `http://localhost:3000`.

## Running Tests

To run the tests for the application, use the following command:
```bash
npm test
```

## Contributing

Feel free to submit issues or pull requests for improvements or bug fixes. 

## License

This project is licensed under the MIT License.