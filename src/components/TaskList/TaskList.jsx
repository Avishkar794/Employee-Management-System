import React from 'react'

const TaskList = () => {
  return (
    <div id = 'task-list' className='mt-10 h-[55%] py-5 flex items-center justify-start gap-5 flex-nowrap w-full overflow-x-auto'>

        <div className='shrink-0 h-full bg-red-400 w-75 rounded-xl p-5'>
            <div className='flex justify-between items-center py'>
                <h3 className='text-sm px-2 py-1 bg-red-600 rounded'>High</h3>
                <h4 className='text-sm'>20 Feb 2026</h4>
            </div>
            <h2 className='mt-5 font-semibold text-2xl'>Make a Youtube Video</h2>
            <p className='text-sm mt-2'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam quod voluptatibus quas illum veritatis dolorum!</p>
        </div>

    </div>
  )
}

export default TaskList