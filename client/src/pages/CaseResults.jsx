import HeroSection from '../components/HeroSection'
import SectionTitle from '../components/SectionTitle'
import CaseResultCard from '../components/CaseResultCard'
import AnimatedCard from '../components/AnimatedCard'

const CaseResults = () => {
  const featuredCases = [
    {
      title: "Complex Wrongful Termination Settlement",
      category: "Employment Law",
      outcome: "Settlement",
      amount: 2100000,
      description: "Our client was wrongfully terminated after reporting workplace safety violations. We secured a substantial settlement without the need for a lengthy trial."
    },
    {
      title: "Medical Malpractice Verdict",
      category: "Personal Injury",
      outcome: "Jury Verdict",
      amount: 3750000,
      description: "After suffering severe complications due to a surgical error, our client received one of the largest medical malpractice verdicts in the county's history."
    },
    {
      title: "High-Profile Criminal Defense Acquittal",
      category: "Criminal Defense",
      outcome: "Acquittal",
      amount: null,
      description: "Our client faced multiple serious felony charges carrying decades of potential prison time. Our defense team secured a full acquittal on all counts."
    }
  ]
  
  const recentCases = [
    {
      title: "Multi-Vehicle Accident Claim",
      category: "Personal Injury",
      outcome: "Settlement",
      amount: 875000,
      description: "Our client suffered severe injuries in a complex multi-vehicle accident. We successfully negotiated with multiple insurance companies to maximize compensation."
    },
    {
      title: "Child Custody Dispute Resolution",
      category: "Family Law",
      outcome: "Favorable Ruling",
      amount: null,
      description: "We helped our client secure primary custody of their children while ensuring fair visitation arrangements that prioritized the children's well-being."
    },
    {
      title: "Business Contract Dispute",
      category: "Business Law",
      outcome: "Settlement",
      amount: 1250000,
      description: "Our client's business partner violated partnership agreements. We resolved the dispute through mediation, avoiding costly litigation while securing fair compensation."
    },
    {
      title: "Intellectual Property Infringement",
      category: "Intellectual Property",
      outcome: "Judgment",
      amount: 950000,
      description: "We successfully protected our client's trademark against infringement, securing damages and an injunction against future unauthorized use."
    },
    {
      title: "Estate Planning Dispute Resolution",
      category: "Estate Law",
      outcome: "Settlement",
      amount: null,
      description: "We represented beneficiaries in a contested will case, reaching a favorable settlement that honored the decedent's wishes while avoiding lengthy probate litigation."
    },
    {
      title: "DUI Charges Reduced",
      category: "Criminal Defense",
      outcome: "Reduced Charges",
      amount: null,
      description: "Our client faced serious DUI charges with significant consequences. Through careful case preparation and negotiation, we secured a plea to reduced charges with minimal penalties."
    }
  ]
  
  return (
    <div>
      {/* Hero Section */}
      <HeroSection 
        title="Our Case Results"
        subtitle="A track record of success across diverse practice areas"
        bgImage="https://images.pexels.com/photos/5668859/pexels-photo-5668859.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
        cta={false}
      />
      
      {/* Overview Section */}
      <section className="py-20">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl font-bold text-primary-800 mb-6">
              Our Results Speak for Themselves
            </h2>
            <p className="text-lg text-secondary-700">
              While past results don't guarantee future outcomes, our track record demonstrates our 
              commitment to achieving the best possible results for our clients across all practice areas. 
              We approach each case with the same dedication and strategic focus.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <AnimatedCard 
              delay={0.1}
              className="bg-primary-800 text-white rounded-lg shadow-elegant p-8 text-center"
              whileHover={{ y: -10 }}
            >
              <div className="text-5xl font-bold text-accent-500 mb-4">$35M+</div>
              <h3 className="text-xl font-bold mb-2">Recovered</h3>
              <p className="text-gray-300">
                Total compensation recovered for our clients through verdicts and settlements
              </p>
            </AnimatedCard>
            
            <AnimatedCard 
              delay={0.2}
              className="bg-primary-800 text-white rounded-lg shadow-elegant p-8 text-center"
              whileHover={{ y: -10 }}
            >
              <div className="text-5xl font-bold text-accent-500 mb-4">250+</div>
              <h3 className="text-xl font-bold mb-2">Cases Won</h3>
              <p className="text-gray-300">
                Successful outcomes achieved for our clients across all practice areas
              </p>
            </AnimatedCard>
            
            <AnimatedCard 
              delay={0.3}
              className="bg-primary-800 text-white rounded-lg shadow-elegant p-8 text-center"
              whileHover={{ y: -10 }}
            >
              <div className="text-5xl font-bold text-accent-500 mb-4">96%</div>
              <h3 className="text-xl font-bold mb-2">Success Rate</h3>
              <p className="text-gray-300">
                Percentage of cases resulting in favorable outcomes for our clients
              </p>
            </AnimatedCard>
          </div>
        </div>
      </section>
      
      {/* Featured Cases Section */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <SectionTitle 
            title="Featured Case Results" 
            subtitle="Highlighting some of our most significant legal victories and successful client outcomes"
            center={true}
          />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredCases.map((caseItem, index) => (
              <CaseResultCard 
                key={index}
                title={caseItem.title}
                category={caseItem.category}
                outcome={caseItem.outcome}
                amount={caseItem.amount}
                description={caseItem.description}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>
      
      {/* Recent Cases Section */}
      <section className="py-20">
        <div className="container-custom">
          <SectionTitle 
            title="Recent Case Results" 
            subtitle="A selection of our recent successful outcomes across different practice areas"
            center={true}
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recentCases.map((caseItem, index) => (
              <CaseResultCard 
                key={index}
                title={caseItem.title}
                category={caseItem.category}
                outcome={caseItem.outcome}
                amount={caseItem.amount}
                description={caseItem.description}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>
      
      {/* Call to Action */}
      <section className="py-20 bg-primary-800 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Discuss Your Case?</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Our team is ready to help you achieve a successful outcome for your legal matter.
            Contact us today for a free consultation.
          </p>
          <a 
            href="/contact" 
            className="bg-accent-600 hover:bg-accent-700 text-white text-lg font-medium py-3 px-8 rounded-md transition-all duration-300 inline-block"
          >
            Schedule a Consultation
          </a>
        </div>
      </section>
      
      {/* Disclaimer */}
      <section className="py-10 bg-gray-100">
        <div className="container-custom">
          <div className="text-sm text-secondary-600 max-w-3xl mx-auto text-center">
            <p className="mb-2 font-medium">Disclaimer</p>
            <p>
              Every case is unique, and past results do not guarantee similar outcomes in future cases. 
              The case results described on this page are based on the specific facts of each case. 
              Results will differ based on the specific legal circumstances of your case.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default CaseResults