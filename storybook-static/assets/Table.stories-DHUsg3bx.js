import{a as e,n as t}from"./chunk-DnJy8xQt.js";import{S as n}from"./iframe-CIabZvHJ.js";import{t as r}from"./jsx-runtime-BpX3lQ6F.js";import{n as i,t as a}from"./Table-C6blII4w.js";import{n as o,t as s}from"./Badge-BFh2Q8_a.js";function c(){let[e,t]=(0,l.useState)({key:`score`,direction:`desc`}),n=d();return(0,u.jsxs)(a,{columns:4,sortState:e,onSortChange:t,"aria-label":`Company table`,children:[(0,u.jsx)(a.Header,{children:(0,u.jsxs)(a.Row,{children:[(0,u.jsx)(a.HeaderCell,{sortKey:`name`,sortable:!0,children:`Company`}),(0,u.jsx)(a.HeaderCell,{sortKey:`industry`,sortable:!0,children:`Industry`}),(0,u.jsx)(a.HeaderCell,{sortKey:`employees`,sortable:!0,align:`right`,children:`Employees`}),(0,u.jsx)(a.HeaderCell,{sortKey:`score`,sortable:!0,align:`right`,children:`Score`})]})}),(0,u.jsx)(a.Body,{children:p.map(e=>(0,u.jsxs)(a.Row,{interactive:!0,onClick:n,children:[(0,u.jsx)(a.Cell,{children:e.name}),(0,u.jsx)(a.Cell,{children:e.industry}),(0,u.jsx)(a.Cell,{align:`right`,children:e.employees.toLocaleString()}),(0,u.jsx)(a.Cell,{align:`right`,children:(0,u.jsx)(s,{tone:`primary`,children:e.score})})]},e.name))})]})}var l,u,d,f,p,m,h,g,_,v;t((()=>{l=e(n(),1),o(),i(),u=r(),{fn:d,userEvent:f}=__STORYBOOK_MODULE_TEST__,p=[{name:`Alpine Labs`,industry:`Biotech`,employees:1840,score:91},{name:`Northstar Cloud`,industry:`Infrastructure`,employees:3210,score:84},{name:`Orbit Payments`,industry:`Fintech`,employees:920,score:88}],m={title:`Design System/Table`,component:a,tags:[`autodocs`],args:{onSortChange:d()}},h={render:()=>(0,u.jsx)(c,{}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`th button`);t[0]&&await f.click(t[0]),t[1]&&await f.click(t[1]);let n=e.querySelector(`tbody tr[role="button"]`);n&&await f.click(n)}},g={render:()=>(0,u.jsx)(a,{columns:2,loading:!0,"aria-label":`Loading table`})},_={render:()=>(0,u.jsxs)(a,{columns:4,"aria-label":`Empty company table`,emptyState:(0,u.jsxs)(`div`,{style:{display:`grid`,gap:`0.75rem`,justifyItems:`center`,padding:`1rem 0`},children:[(0,u.jsx)(`strong`,{children:`No rows available`}),(0,u.jsx)(`span`,{children:`Use filters or data loading to populate the table.`})]}),children:[(0,u.jsx)(a.Header,{children:(0,u.jsxs)(a.Row,{children:[(0,u.jsx)(a.HeaderCell,{children:`Company`}),(0,u.jsx)(a.HeaderCell,{children:`Industry`}),(0,u.jsx)(a.HeaderCell,{align:`right`,children:`Employees`}),(0,u.jsx)(a.HeaderCell,{align:`right`,children:`Score`})]})}),(0,u.jsx)(a.Body,{})]})},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => <SortableTableStory />,
  play: async ({
    canvasElement
  }) => {
    const headers = canvasElement.querySelectorAll('th button');
    if (headers[0]) {
      await userEvent.click(headers[0]);
    }
    if (headers[1]) {
      await userEvent.click(headers[1]);
    }
    const row = canvasElement.querySelector('tbody tr[role="button"]');
    if (row) {
      await userEvent.click(row);
    }
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => <Table columns={2} loading aria-label="Loading table" />
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => <Table columns={4} aria-label="Empty company table" emptyState={<div style={{
    display: 'grid',
    gap: '0.75rem',
    justifyItems: 'center',
    padding: '1rem 0'
  }}>
          <strong>No rows available</strong>
          <span>Use filters or data loading to populate the table.</span>
        </div>}>
      <Table.Header>
        <Table.Row>
          <Table.HeaderCell>Company</Table.HeaderCell>
          <Table.HeaderCell>Industry</Table.HeaderCell>
          <Table.HeaderCell align="right">Employees</Table.HeaderCell>
          <Table.HeaderCell align="right">Score</Table.HeaderCell>
        </Table.Row>
      </Table.Header>
      <Table.Body />
    </Table>
}`,..._.parameters?.docs?.source}}},v=[`Sortable`,`Loading`,`Empty`]}))();export{_ as Empty,g as Loading,h as Sortable,v as __namedExportsOrder,m as default};