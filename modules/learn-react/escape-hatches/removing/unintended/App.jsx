/*
    demonstrate how functions and objects are compared by object
    identity and not their contents
*/

import Object from "./Object"
import ObjectFixedGlobal from "./ObjectFixedGlobal"
import ObjectFixedLocal from "./ObjectFixedLocal"
import FunctionFixedLocal from "./FunctionFixedLocal"
import Props from "./Props"
import PropsFixedLocalValue from "./PropsFixedLocalValue"
import FunctionPropsFixedLocalValue from "./FunctionPropsFixedLocalValue"

export default function Unintended() {
    return (
        <div className="h-full flex flex-wrap">
            <Object />
            <ObjectFixedGlobal />
            <ObjectFixedLocal />
            <FunctionFixedLocal />
            <Props />
            <PropsFixedLocalValue />
            <FunctionPropsFixedLocalValue />
        </div>
    )
}
