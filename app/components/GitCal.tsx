import React from 'react'
import GitHubCalendar from "react-github-calendar";

export const GitCal = () => {
    const customTheme = {
        dark: ["#F5F3FF", "#C7D2FE", "#818CF8", "#4F46E5", "#312E81"]

    };
    return (
            <section
                className="text-white"
        >
            <GitHubCalendar
                username="VrajVed"
                theme={customTheme}
                blockSize={7}
                fontSize={12}
            />
        </section>
    )
}