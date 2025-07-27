import AnimatedCard from './AnimatedCard'

const CaseResultCard = ({ title, outcome, description, category, amount, delay = 0 }) => {
  return (
    <AnimatedCard 
      delay={delay} 
      className="bg-white rounded-lg shadow-elegant p-6 h-full border-l-4 border-accent-600"
    >
      <div className="flex flex-col h-full">
        <div className="mb-4">
          <span className="inline-block px-3 py-1 bg-primary-100 text-primary-800 rounded-full text-sm font-medium">
            {category}
          </span>
        </div>
        <h3 className="text-xl font-bold text-primary-800 mb-2">{title}</h3>
        {amount && (
          <div className="text-2xl font-bold text-accent-600 mb-3">${amount.toLocaleString()}</div>
        )}
        <div className="mb-3">
          <span className="font-semibold">Outcome:</span> {outcome}
        </div>
        <p className="text-secondary-600 flex-grow">{description}</p>
      </div>
    </AnimatedCard>
  )
}

export default CaseResultCard