function projectTime (name, projects) {
    let hoursPerProject = 3
    let neededHours = projects * hoursPerProject
console.log (`The architect ${name} will need ${neededHours} hours to complete ${projects} project/s.`)
}
projectTime ("George", 4)