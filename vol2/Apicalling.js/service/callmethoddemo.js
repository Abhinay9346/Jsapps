// call method
const movieinfo = {
    moviedetails: function(rating,review) {
        return this.heroname + " " + this.villaname + " " + rating + " " + review;
    }
}
const Bahubali = {
    heroname: "Prabhas ",
    villaname: " Rana Daggubati "
}
console.log(movieinfo.moviedetails.call(Bahubali, "4.5", " Excellent Movie"));