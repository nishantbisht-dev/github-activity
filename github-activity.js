// read username from terminal
const username = process.argv[2]
// this line means when i run: node github-activity.js nishantbisht-dev,     then from above code js gives username as "nishantbisht-dev"


// process.argv[0] → node
// process.argv[1] → github-activity.js
// process.argv[2] → kamranahmedse


// check is username is missing
if (!username) {
    console.log("Please provide a GitHub username");
    console.log("Usage: node github-activity.js <username>");
    process.exit(1);
}

// console.log(username)

// fetch data from github api
async function fetchGitHubActivity() {
    try {
        const url = `https://api.github.com/users/${username}/events`; // this creates api url, if username is nishantbisht-dev, url becomes: https://api.github.com/users/nishantbisht-dev/events

        const response = await fetch(url); // this send request to github api

        // handle invalid username - this protects your app from crashing.
        if (!response.ok) {
            console.log("GitHub user not found or API request failed");
            return;
        }

        const events = await response.json(); // github sends json data, this converts it into JavaScript array/object.

        if (events.length === 0) {
            console.log("No recent activity found")
            return;
        }


        // this loops over all activity is for every github event, it creates a readable message and prints it.
        events.forEach((event) => {
            const message = formatEvent(event);

            if (message) {
                console.log(`- ${message}`);
            }
        });

    } catch (error) {
        console.log("Something went wrong while fetching GitHub activity")
    }
}

// this format gives different event types
function formatEvent(event) {
    const repoName = event.repo.name;

     // This API gives technical names like PushEvent, but users should see simple messages like: Pushed commits to username/repo
    switch (event.type) {
        case "PushEvent": {
            const commitCount = event.payload.commits.length;
            return `Pushed ${commitCount} commit${commitCount > 1 ? "s" : ""} to ${repoName}`;
        }

        case "IssueEvent":
            return `${capitalize(event.payload.action)} an issue in ${repoName}`

        case "WatchEvent":
            return `Starred ${repoName}`;

        case "ForkEvent":
            return `Forked ${repoName}`

        case "CreateEvent":
            return `Created ${event.payload.ref_type} in ${repoName}`;

        case "PullRequestEvent":
            return `${capitalize(event.payload.action)} a pull request in ${repoName}`;

        default:
            return `${event.type.replace("Event", "")} in ${repoName}`;
    }
}

function capitalize(word) {
    return word.charAt(0).toUpperCase() + word.slice(1);
}

fetchGitHubActivity()

