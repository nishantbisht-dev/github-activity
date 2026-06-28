# GitHub User Activity CLI

https://roadmap.sh/projects/github-user-activity

A simple command line application built with Node.js that fetches and displays the recent public activity of any GitHub user using the GitHub API.

## Features

* Fetch recent GitHub user activity
* Display activity directly in the terminal
* Show different activity types like:

  * Push events
  * Issues
  * Stars
  * Forks
  * Pull requests
* Handle invalid username or API errors
* Built without external libraries

## Technologies Used

* Node.js
* GitHub API
* JavaScript
* Fetch API

## Project Structure

```bash
github-user-activity/
│
├── github-activity.js
└── README.md
```

## API Used

This project uses the GitHub Events API:

```bash
https://api.github.com/users/<username>/events
```

Example:

```bash
https://api.github.com/users/kamranahmedse/events
```

## How to Run

First, make sure Node.js is installed on your system.

Clone or download this project, then open the project folder in terminal.

Run the command:

```bash
node github-activity.js <username>
```

Example:

```bash
node github-activity.js kamranahmedse
```

## Example Output

```bash
- Pushed 3 commits to kamranahmedse/developer-roadmap
- Opened an issue in kamranahmedse/developer-roadmap
- Starred kamranahmedse/developer-roadmap
- Forked kamranahmedse/developer-roadmap
```

## Error Handling

If the username is missing:

```bash
Please provide a GitHub username
Usage: node github-activity.js <username>
```

If the username is invalid or API request fails:

```bash
GitHub user not found or API request failed
```

## What I Learned

Through this project, I practiced:

* Reading command line arguments using `process.argv`
* Fetching data from an API
* Handling JSON response data
* Displaying formatted output in the terminal
* Writing error handling for CLI applications

## Future Improvements

* Filter activity by event type
* Show activity date and time
* Add better formatted terminal output
* Cache recent API responses
* Convert the command to run globally as `github-activity <username>`
