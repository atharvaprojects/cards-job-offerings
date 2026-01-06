
import Card from './components /Card'
const App = () => {
  const jobOpenings = [
  {
    brandlogo: "https://images.unsplash.com/photo-1706426629246-2a3c3e3e3ff2?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGdvb2dsZSUyMGxvZ298ZW58MHx8MHx8fDA%3D",
    companyName: "Google",
    datePosted: "5 days ago",
    post: "Frontend Software Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$222/hr",
    location: "Bangalore, India",
  },
  {
    brandlogo: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",
    companyName: "Apple",
    datePosted: "2 weeks ago",
    post: "iOS App Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$111/hr",
    location: "Hyderabad, India",
  },
  {
    brandlogo: "https://images.unsplash.com/photo-1665799871677-f1fd17338b43?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWV0YSUyMGxvZ298ZW58MHx8MHx8fDA%3D",
    companyName: "Meta",
    datePosted: "3 days ago",
    post: "React Developer",
    tag1: "Remote",
    tag2: "Senior Level",
    pay: "$45/hr",
    location: "Remote, India",
  },
  {
    brandlogo: "https://images.unsplash.com/photo-1649734926695-1b1664e98842?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YW1hem9uJTIwbG9nb3xlbnwwfHwwfHx8MA%3D%3D",
    companyName: "Amazon",
    datePosted: "1 week ago",
    post: "Backend Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$89/hr",
    location: "Mumbai, India",
  },
  {
    brandlogo: "https://upload.wikimedia.org/wikipedia/commons/7/75/Netflix_icon.svg",
    companyName: "Netflix",
    datePosted: "10 days ago",
    post: "UI Engineer",
    tag1: "Contract",
    tag2: "Senior Level",
    pay: "$46/hr",
    location: "Remote, India",
  },
  {
    brandlogo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
    companyName: "Microsoft",
    datePosted: "4 weeks ago",
    post: "Software Development Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$87/hr",
    location: "Pune, India",
  },
  {
    brandlogo: "https://images.unsplash.com/photo-1662947475743-35a389428742?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dGVzbGElMjBsb2dvfGVufDB8fDB8fHww",
    companyName: "Tesla",
    datePosted: "6 days ago",
    post: "Frontend Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$94/hr",
    location: "Bangalore, India",
  },
  {
    brandlogo: "https://images.unsplash.com/photo-1649734926700-8dfb770ffaee?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YWRvYmUlMjBsb2dvfGVufDB8fDB8fHww",
    companyName: "Adobe",
    datePosted: "3 weeks ago",
    post: "UI/UX Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$130/hr",
    location: "Noida, India",
  },
  {
    brandlogo: "https://images.unsplash.com/photo-1662947774668-e2ca450802df?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8b3JhY2xlJTIwbG9nb3xlbnwwfHwwfHx8MA%3D%3D",
    companyName: "Oracle",
    datePosted: "10 weeks ago",
    post: "Java Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$230/hr",
    location: "Mumbai, India",
  },
  {
    brandlogo: "https://images.unsplash.com/photo-1657947953120-6e5201f3b3ed?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dWJlciUyMGxvZ298ZW58MHx8MHx8fDA%3D",
    companyName: "Uber",
    datePosted: "8 days ago",
    post: "Full Stack Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$120/hr",
    location: "Bangalore, India",
  },
];







  return (
        <div className="parent">
          {jobOpenings.map(function(elem, idx){
            return <div key={idx}>
              <Card company ={elem.companyName} post={elem.post} tag1={elem.tag1} tag2={elem.tag2} pay = {elem.pay} brandlogo ={elem.brandlogo} location= {elem.location} datePosted={elem.datePosted} />
            </div>
          })}
        </div>
  )
}

export default App
