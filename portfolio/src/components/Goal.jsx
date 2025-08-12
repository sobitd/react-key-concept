export default function Goal({ goal }) {
    return (
        <>
            <h2>{goal.title}</h2>
            <p>{goal.description}</p>
        </>
    )
}