export const positiveData = [
    {
        name: 'Valid data',
        data: {
            title: `Test Challenge ${Date.now()}`,
            flag: "CTFlearn{test_flag}",
            description: "This is a test challenge.",
            category: "Binary",
            points: "100",
            howToSolve: "Just solve it.Just solve it.Just solve it.",
        }
    }
]

export const negativeData = [
    {
        name: 'Invalid flag',
        data: {
            title: `Test Challenge ${Date.now()}`,
            flag: "12345678910",
            description: "This is a test challenge.",
            category: "Binary",
            points: "100",
            howToSolve: "Just solve it.Just solve it.Just solve it.",
        }
    }
]



