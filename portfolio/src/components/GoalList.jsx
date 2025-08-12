import Goal from "./Goal";

export default function GoalList({goals}) {
    return (
        <main>
            <ul>
                {goals.map((goal, index) => (
                    <li key={index}>
                        <Goal goal={goal} />
                    </li>
                ))}
            </ul>
        </main>
    )
}
           