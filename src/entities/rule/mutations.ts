import { gql } from '@apollo/client/core';

export const CREATE_RULE_MUTATION = gql`
mutation CreateFilterRule($input: FilterRuleMutationInput!) {
  createFilterRule(input: $input) {
    id
    name
    description
    createdAt
    updatedAt
  }
}
`;

export const UPDATE_RULE_MUTATION = gql`
mutation UpdateFilterRule($id: Uuid!, $input: FilterRuleMutationInput!) {
  updateFilterRule(id: $id, input: $input) {
    id
    name
    description
    createdAt
    updatedAt
  }
}
`;
