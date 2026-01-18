const {updateSelectionFlagsService} = require('../../services/delegateService');

const updateSelectionFlagsController = async (req, res) => {
  try {
    const result = await updateSelectionFlagsService();
    res.status(200).json({
      message: 'Flags updated successfully for selected documents.',
      data: result
    });
  } catch (error) {
    console.error('Error updating selection flags:', error);
    res.status(500).json({
      message: 'An error occurred while updating selection flags.',
      error: error.message
    });
  }
};

module.exports = {updateSelectionFlagsController};
