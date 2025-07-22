import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
  type SetStateAction,
} from "react";
import { isUndefined, isFunction } from "../utils/is";
import usePrevious from "./usePrevious";

export default function useMergeValue<T>(
  defaultStateValue: T, // 组件自身的默认值
  props?: {
    defaultValue?: T;
    value?: T;
    onChange?: (value: T) => void;
  }
): [T, React.Dispatch<React.SetStateAction<T>>, T] {
  const { defaultValue, value: propsValue, onChange } = props || {};
  const isFirstRenderRef = useRef(true);
  const prevPropsValue = usePrevious(propsValue);

  // 组件内部状态：优先受控 value > 非受控 defaultValue > 组件默认值
  const [stateValue, setStateValue] = useState<T>(
    !isUndefined(propsValue)
      ? propsValue
      : !isUndefined(defaultValue)
      ? defaultValue
      : defaultStateValue
  );

  useEffect(() => {
    // 第一次渲染时候，props.value 已经在useState里赋值给stateValue了，不需要再次赋值。
    if (isFirstRenderRef.current) {
      isFirstRenderRef.current = false;
      return;
    }

    // 外部value等于undefined，也就是一开始有值，后来变成了undefined（
    // 可能是移除了value属性，或者直接传入的undefined），那么就更新下内部的值。
    // 如果value有值，在下一步逻辑中直接返回了value，不需要同步到stateValue
    /**
     *  prevPropsValue !== value: https://github.com/arco-design/arco-design/issues/1686
     *  react18 严格模式下 useEffect 执行两次，可能出现 defaultValue 不生效的问题。
     */
    if (propsValue === undefined && prevPropsValue !== propsValue) {
      setStateValue(propsValue!);
    }
  }, [propsValue, prevPropsValue]);

  const setState = useCallback(
    (value: SetStateAction<T>) => {
      const res = isFunction(value) 
        ? (value as (prevState: T) => T)(stateValue)
        : value as T;
      if (isUndefined(propsValue)) {
        setStateValue(res);
      }
      onChange?.(res);
    },
    [stateValue, propsValue, onChange]
  );

  const mergedValue = isUndefined(propsValue) ? stateValue : propsValue;

  return [mergedValue, setState, stateValue];
}
