import classNames from "classnames";

function ExpandablePanel({ header, children }) {
    return (
        <div>
            {header}

            <div className="p-2 border-t">
                {children}
            </div>
        </div>
    );
}

export default ExpandablePanel;
