import React from "react";
import { getTimeIntervalInFormat } from "../controller/base-controller-utils";

export interface StackProject {
  name: string;
  timeStart: Date;
  timeEnd?: Date;
}

export interface StackCategory {
  title: string;
  /** Technologies used in every project, shown in one merged cell */
  common?: React.ReactNode[];
  /** Project specific technologies, in the same order as the projects */
  stacks: React.ReactNode[][];
}

const StackList = (props: { stack: React.ReactNode[] }) => (
  <ul>
    { props.stack.map((technology, index) => <li key={ index }>{ technology }</li>) }
  </ul>
);

const ProjectStackTable = (props: { projects: StackProject[], categories: StackCategory[] }) => (
  <table className="project-stacks">
    <thead>
      <tr>
        <td/>
        { props.projects.map((project) => (
          <th key={ project.name } scope="col">
            { project.name }
            <span className="period">{ getTimeIntervalInFormat(project.timeStart, project.timeEnd) }</span>
          </th>
        )) }
      </tr>
    </thead>
    { props.categories.map((category) => {
      const title = (
        <th scope="rowgroup" rowSpan={ category.common ? 2 : 1 }>
          <span className="category">{ category.title }</span>
        </th>
      );

      return (
        <tbody key={ category.title }>
          { category.common && (
            <tr>
              { title }
              <td className="common" colSpan={ props.projects.length }
                  data-project={ props.projects.map((project) => project.name).join(", ") }>
                <StackList stack={ category.common }/>
              </td>
            </tr>
          ) }
          <tr>
            { !category.common && title }
            { category.stacks.map((stack, index) => (
              <td key={ props.projects[index].name } data-project={ props.projects[index].name }>
                <StackList stack={ stack }/>
              </td>
            )) }
          </tr>
        </tbody>
      );
    }) }
  </table>
);

export default ProjectStackTable;
