import { ArrowUpRight } from "lucide-react";
import { visuallyHidden } from "../../styles/common.css";
import { compatibilityDisclaimerStyle } from "./BuildTable/BuildTable.css";

export function BuildDisclaimers() {
  return (
    <>
      <p className={compatibilityDisclaimerStyle}>
        Please read about compatibility of motherboards and CPUs before finalizing your build. First
        check the type of CPU socket that the motherboard supports for eg. AMD Socket AM5 / Intel
        Socket 1851 and also check the "Supported CPUs" lists on the mobo manufacturers' website.{" "}
        <a
          href="https://www.gigabyte.com/Motherboard/B550M-C/support#Support-Cpu-Support"
          target="_blank"
          rel="noreferrer"
        >
          An example
          <span className={visuallyHidden}> (opens in a new tab)</span>
          <ArrowUpRight
            size={20}
            strokeWidth={1}
            style={{ marginTop: "0.1rem" }}
            aria-hidden="true"
          />
        </a>
      </p>
      <p className={compatibilityDisclaimerStyle}>
        Also please check if your CPU and GPU are bottlenecking each other here:{"  "}
        <a href="https://www.isitbottlenecked.com/" target="_blank" rel="noreferrer">
          isitbottlenecked.com
          <span className={visuallyHidden}> (opens in a new tab)</span>
          <ArrowUpRight
            size={20}
            strokeWidth={1}
            style={{ marginTop: "0.1rem" }}
            aria-hidden="true"
          />
        </a>
      </p>
    </>
  );
}
