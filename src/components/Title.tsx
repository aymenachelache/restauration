
function Title({text1, text2}: {text1: string, text2:string}) {
  return (
    <div>
        <div className="inline-flex gap-2 items-center mb-3">
            <p className="text-gary-500">{text1} <span className="text-gray-700 font-medium">{text2}</span></p>
            <p className="w-8 sm:w-12 h-[1px] sm:h-[2px] bg-gray-700"></p>
        </div>
    </div>
  )
}

export default Title