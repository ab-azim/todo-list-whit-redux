
import { decrement, increment } from "./redux/modules/counter/counter.slice"
import { useAppDispatch, useAppSelector } from "./hook/reduxHook";

const Counter = () => {

    const counter = useAppSelector((store) => store.counter)
    console.log(counter);


    const dispatch = useAppDispatch()

    const handleIncrement = () => {
        dispatch(increment(5))
    }
    const handleDecrement = () => {
        dispatch(decrement(2))
    }

    return (
        <div className='flex gap-4'>
            <button onClick={handleIncrement} className='bg-pink-400 px-9 py-2.5 rounded-md cursor-pointer'>increment</button>
            <h1 className='text-3xl'>{counter.count}</h1>
            <button onClick={handleDecrement} className='bg-pink-400 px-9 py-2.5 rounded-md cursor-pointer'>decrement</button>
        </div>
    )
}

export default Counter
